import { useState, useEffect } from 'react';
import axios from 'axios';
import GlossaryTooltip from './GlossaryTooltip';
import './MarketWatchWidget.css';

const renderTicker = (ticker) => {
  if (typeof ticker === 'string' && ticker.endsWith('.zw')) {
    return (
      <span className="ticker-cell">
        <span>{ticker.replace('.zw', '')}</span>
        <GlossaryTooltip
          term=".zw Suffix"
          explanation="Indicates the asset is listed on the Zimbabwe Stock Exchange (ZSE)."
        >
          <span className="ticker-suffix">.zw</span>
        </GlossaryTooltip>
      </span>
    );
  }
  return <span className="ticker-cell">{ticker}</span>;
};

const MarketWatchWidget = ({ type }) => {
  const [data, setData] = useState([]);
  const [gainers, setGainers] = useState([]);
  const [losers, setLosers] = useState([]);
  const [activeTab, setActiveTab] = useState('gainers');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        if (type === 'reits-simple' || type === 'watchlist') {
          const res = await axios.get('http://localhost:8000/api/market/reits');
          setData(res.data);
        } else if (type === 'movers') {
          const [gRes, lRes] = await Promise.all([
            axios.get('http://localhost:8000/api/market/equities/Top Gainers'),
            axios.get('http://localhost:8000/api/market/equities/Top Losers'),
          ]);
          setGainers(gRes.data);
          setLosers(lRes.data);
        }
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [type]);

  if (loading) {
    return (
      <div className="card h-100 card-body market-watch-loading">
        Loading market feed
      </div>
    );
  }

  if (type === 'reits-simple' || type === 'watchlist') {
    const rows = data.slice(0, 4);
    return (
      <div className="card h-100">
        <div className="card-header">
          <h2 className="card-title">
            <GlossaryTooltip
              term="REIT"
              explanation="Real Estate Investment Trust. A company that owns or finances income-producing real estate."
            >
              REITs
            </GlossaryTooltip>{' '}
            {type === 'watchlist' ? 'watchlist' : 'performance'}
          </h2>
          <span className="live-indicator">
            <span className="live-dot" />
            ZSE
          </span>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Ticker</th>
                <th className="th-right">Price</th>
                <th className="th-right">Updated</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((item, i) => (
                <tr key={`${item.ticker}-${i}`}>
                  <td>{renderTicker(item.ticker)}</td>
                  <td className="td-right mono">${(item.price / 100).toFixed(2)}</td>
                  <td className="td-right mono text-muted">{item.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (type === 'movers') {
    const list = activeTab === 'gainers' ? gainers : losers;
    return (
      <div className="card h-100">
        <div className="card-header">
          <h2 className="card-title">
            <GlossaryTooltip
              term="ZSE"
              explanation="Zimbabwe Stock Exchange. The primary stock exchange in Zimbabwe."
            >
              ZSE
            </GlossaryTooltip>{' '}
            market movers
          </h2>
          <span className="live-indicator">
            <span className="live-dot" />
            Live
          </span>
        </div>
        <div className="tabs-bar">
          <button
            type="button"
            className={activeTab === 'gainers' ? 'active' : ''}
            onClick={() => setActiveTab('gainers')}
          >
            Top gainers
          </button>
          <button
            type="button"
            className={activeTab === 'losers' ? 'active' : ''}
            onClick={() => setActiveTab('losers')}
          >
            Top losers
          </button>
        </div>
        <div className="table-wrap market-watch-scroll">
          <table>
            <thead>
              <tr>
                <th>Ticker</th>
                <th className="th-right">Last price</th>
                <th className="th-right">Updated</th>
              </tr>
            </thead>
            <tbody>
              {list.map((item, i) => (
                <tr key={`${item.ticker}-${i}`}>
                  <td>{renderTicker(item.ticker)}</td>
                  <td className="td-right mono">${(item.price / 100).toFixed(2)}</td>
                  <td className="td-right mono text-muted">{item.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  return null;
};

export default MarketWatchWidget;
