from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import sqlite3

app = FastAPI()

# Allow CORS for React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

DB_NAME = "market_data.db"

@app.get("/api/market/reits")
def get_reits():
    conn = sqlite3.connect(DB_NAME)
    cursor = conn.cursor()
    try:
        cursor.execute("SELECT ticker, price_cents, scraped_at FROM reit_prices ORDER BY scraped_at DESC LIMIT 10")
        data = [{"ticker": row[0], "price": row[1], "date": row[2]} for row in cursor.fetchall()]
    except sqlite3.OperationalError:
        data = []
    conn.close()
    return data

@app.get("/api/market/equities/{category}")
def get_equities(category: str):
    conn = sqlite3.connect(DB_NAME)
    cursor = conn.cursor()
    # category is expected to be 'Top Gainers' or 'Top Losers'
    try:
        cursor.execute("SELECT ticker, price_cents, scraped_at FROM equity_prices WHERE category = ? ORDER BY scraped_at DESC LIMIT 10", (category,))
        data = [{"ticker": row[0], "price": row[1], "date": row[2]} for row in cursor.fetchall()]
    except sqlite3.OperationalError:
        data = []
    conn.close()
    return data

@app.post("/api/login")
def login(creds: dict):
    # Dummy authentication for illustration
    if creds.get("username") and creds.get("password"):
        return {"token": "dummy-jwt-token"}
    return {"error": "Invalid credentials"}

@app.get("/api/portfolio")
def get_portfolio():
    conn = sqlite3.connect(DB_NAME)
    cursor = conn.cursor()
    
    # Mock user holdings mapped to ZSE tickers
    user_holdings = [
        {"ticker": "CBZ.zw", "name": "CBZ Holdings", "type": "Stock", "shares": 150, "avgPrice": 125000.00},
        {"ticker": "FMP.zw", "name": "First Mutual", "type": "Stock", "shares": 500, "avgPrice": 30000.00},
        {"ticker": "REV.zw", "name": "Revitus Property", "type": "REIT", "shares": 1000, "avgPrice": 4500.00},
        {"ticker": "TIG.zw", "name": "Tigere Property", "type": "REIT", "shares": 800, "avgPrice": 5200.00},
    ]
    
    portfolio = []
    
    for holding in user_holdings:
        ticker = holding["ticker"]
        table = "equity_prices" if holding["type"] == "Stock" else "reit_prices"
        
        try:
            cursor.execute(f"SELECT price_cents FROM {table} WHERE ticker = ? ORDER BY scraped_at DESC LIMIT 1", (ticker,))
            result = cursor.fetchone()
            current_price = (result[0] / 100.0) if result else (holding["avgPrice"] / 100.0)
            
            avg_price_dollars = holding["avgPrice"] / 100.0
            value = current_price * holding["shares"]
            
            # Prevent division by zero
            if avg_price_dollars > 0:
                change = ((current_price - avg_price_dollars) / avg_price_dollars) * 100
            else:
                change = 0.0
            
            portfolio.append({
                "ticker": ticker,
                "name": holding["name"],
                "type": holding["type"],
                "shares": holding["shares"],
                "avgPrice": avg_price_dollars,
                "currentPrice": current_price,
                "value": value,
                "change": round(change, 2)
            })
        except sqlite3.OperationalError:
            pass
            
    conn.close()
    return portfolio
