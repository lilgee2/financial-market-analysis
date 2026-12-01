# Project Guide (`financial market`)

This file summarizes the architecture, commands, endpoints, database schema, and known gotchas so future sessions do not need to scan every file from scratch.

## Overview
- **Backend:** FastAPI app in `backend.py` reading from local SQLite (`market_data.db`) on port `8000`.
- **Frontend:** React 19 + Vite 8 app (`WealthSprout`) in `frontend/` calling `http://localhost:8000/api/*`.
- **Data scripts:** Python scripts in the repo root for scraping ZSE prices (`scraper.py`), fetching Yahoo Finance history (`pipeline.py`), computing technical indicators (`transform.py`), and printing DB snapshots (`read_db.py`).

## File Map

### Root (`c:\Users\PC\Desktop\projects\Python\financial market`)
- `backend.py` — FastAPI server (`app`), CORS (`allow_origins=["*"]`), SQLite queries against `market_data.db`.
- `start.bat` — Windows batch launcher starting backend (`port 8000`) and frontend (`npm run dev`).
- `run_scraper.bat` — Windows batch launcher executing `python scraper.py`.
- `scraper.py` — Headless Chrome Selenium scraper for `https://www.zse.co.zw/` (table 1: `Top Gainers`, table 2: `Top Losers`, table 4: `Real Estate Investment Trusts`) -> writes to `reit_prices` and `equity_prices`.
- `pipeline.py` — `MarketDataPipeline` (`yfinance`, defaults to `AAPL` in `__main__`) -> writes to `daily_prices`.
- `transform.py` — `FeatureEngineer` computing `sma_10`, `sma_50`, `daily_return`, and `Volatility_10d` from `daily_prices` -> writes table `engineerd_features`.
- `read_db.py` — CLI printout of the 5 latest `Top Gainers`, `Top Losers`, and `REITs` from `market_data.db`.
- `market_data.db` — SQLite database file used by all Python modules.

### Frontend (`frontend/`)
- `package.json` — React `19.2.6`, `react-router-dom`, `axios`, `recharts`, `lucide-react`, Vite `8.0.12`. Scripts: `dev`, `build`, `lint`, `preview`.
- `src/App.jsx` — Router and `ProtectedRoute` wrapper (sidebar, top navbar, floating support chat UI). Routes: `/login`, `/dashboard`, `/markets`, `/portfolio`, `/accounts`, `/statements`, `/settings`, `/goals`, `/funding`, `/packages`, `/referrals`, `/support`.
- `src/context/AuthContext.jsx` — Auth state stored in `sessionStorage` under key `token`; posts to `http://localhost:8000/api/login`.
- `src/pages/Login.jsx` — Login form (`Email Address` input is `type="text"`, `Password` input).
- Frontend API callers (all target `http://localhost:8000`):
  - `src/context/AuthContext.jsx` -> `POST /api/login`
  - `src/components/MarketWatchWidget.jsx` -> `GET /api/market/reits`, `GET /api/market/equities/Top Gainers`, `GET /api/market/equities/Top Losers`
  - `src/pages/Markets.jsx` -> `GET /api/market/reits`
  - `src/pages/Portfolio.jsx` -> `GET /api/portfolio`

## Running the Project

### Backend
Run from the repo root so `DB_NAME = "market_data.db"` resolves properly:
```powershell
uvicorn backend:app --reload --reload-exclude frontend --port 8000
```
Or without auto-reload:
```powershell
uvicorn backend:app --port 8000
```

> **Important Gotcha (`uvicorn --reload`):** `watchfiles` is not installed, so `uvicorn --reload` falls back to `StatReload`. Running `uvicorn backend:app --reload` without `--reload-exclude frontend` polls ~14,400+ files in `frontend/node_modules`, causing high CPU usage and making HTTP requests to `localhost:8000` time out. Also avoid clicking inside Windows `cmd` windows (QuickEdit selection pauses the process).

### Frontend
```powershell
cd frontend
npm run dev
```
Runs Vite dev server on `http://localhost:5173`.

### Scraper
```powershell
python scraper.py
```

## Backend API (`backend.py`)
- `POST /api/login`
  - Body: `{"username": "<str>", "password": "<str>"}`
  - Dummy authentication: **any non-empty `username` and `password`** returns `{"token": "dummy-jwt-token"}`; otherwise returns `{"error": "Invalid credentials"}`.
- `GET /api/market/reits`
  - Returns latest 10 rows from `reit_prices`: `[{"ticker", "price", "date"}]`.
- `GET /api/market/equities/{category}`
  - Returns latest 10 rows from `equity_prices` matching `category` (e.g. `Top Gainers`, `Top Losers`): `[{"ticker", "price", "date"}]`.
- `GET /api/portfolio`
  - Returns computed holdings (`ticker`, `name`, `type`, `shares`, `avgPrice`, `currentPrice`, `value`, `change`) for hardcoded mock ZSE holdings (`CBZ.zw`, `FMP.zw`, `REV.zw`, `TIG.zw`), looking up latest `price_cents` from `equity_prices` / `reit_prices` (falling back to `avgPrice / 100.0`).

## SQLite Tables (`market_data.db`)
- `reit_prices(id, ticker, price_cents, scraped_at)`
- `equity_prices(id, ticker, price_cents, category, scraped_at)`
- `daily_prices(id, ticker, date, open_price, high, low, close_price, volume)` (`UNIQUE(ticker, date)`)
- `engineerd_features` (created/replaced by `transform.py` with `date` index, OHLCV, `sma_10`, `sma_50`, `daily_return`, `Volatility_10d`)

