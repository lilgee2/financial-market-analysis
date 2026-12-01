import { useState, useEffect } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { TrendingUp, TrendingDown } from 'lucide-react';
import axios from 'axios';
import './Portfolio.css';

const formatCurrency = (amount) =>
  `$${Number(amount).toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

const Portfolio = () => {
  const [holdings, setHoldings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPortfolio = async () => {
      try {
        const response = await axios.get('http://localhost:8000/api/portfolio');
        setHoldings(response.data);
      } catch (error) {
        console.error('Error fetching portfolio:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchPortfolio();
  }, []);

  if (loading) {
    return (
      <div className="page-container">
        <div className="card card-body portfolio-loading">Syncing ZSE holdings</div>
      </div>
    );
  }

  const totalValue = holdings.reduce((acc, curr) => acc + curr.value, 0);
  const totalCost = holdings.reduce((acc, curr) => acc + curr.avgPrice * curr.shares, 0);
  const totalReturn = totalValue - totalCost;
  const totalReturnPct = totalCost > 0 ? (totalReturn / totalCost) * 100 : 0;

  const sortedHoldings = [...holdings].sort((a, b) => b.change - a.change);
  const topPerformer = sortedHoldings.length > 0 ? sortedHoldings[0] : null;
  const worstPerformer = sortedHoldings.length > 0 ? sortedHoldings[sortedHoldings.length - 1] : null;

  const stockValue = holdings.filter((h) => h.type === 'Stock').reduce((a, b) => a + b.value, 0);
  const reitValue = holdings.filter((h) => h.type === 'REIT').reduce((a, b) => a + b.value, 0);
  const cashValue = 12500.0;
  const totalWithCash = totalValue + cashValue;

  const assetAllocation = [
    { name: 'ZSE equities', value: stockValue, color: '#166534' },
    { name: 'REITs', value: reitValue, color: '#525252' },
    { name: 'Cash reserves', value: cashValue, color: '#d4d4d8' },
  ].filter((a) => a.value > 0);

  return (
    <div className="page-container animate-fade-in">
      <header className="page-header">
        <div>
          <h1 className="page-title">Portfolio</h1>
          <p className="page-subtitle">ZSE equity and REIT positions calculated from latest scraped prices</p>
        </div>
        <span className="live-indicator">
          <span className="live-dot" />
          Synced with market_data.db
        </span>
      </header>

      <div className="portfolio-stats-grid">
        <div className="card card-body stat-card">
          <div className="stat-label">Total balance</div>
          <div className="stat-figure tabular">{formatCurrency(totalWithCash)}</div>
          <div className={`stat-delta tabular ${totalReturn >= 0 ? 'text-success' : 'text-danger'}`}>
            {totalReturn >= 0 ? '+' : ''}
            {formatCurrency(totalReturn)} ({totalReturnPct.toFixed(2)}%) vs cost basis
          </div>
        </div>

        <div className="card card-body stat-card">
          <div className="stat-label">Top performer</div>
          <div className="stat-figure-text">{topPerformer ? topPerformer.name : 'No data'}</div>
          {topPerformer && (
            <div className={`stat-delta tabular ${topPerformer.change >= 0 ? 'text-success' : 'text-danger'}`}>
              {topPerformer.change > 0 ? '+' : ''}
              {topPerformer.change.toFixed(2)}% vs average cost
            </div>
          )}
        </div>

        <div className="card card-body stat-card">
          <div className="stat-label">Lowest performer</div>
          <div className="stat-figure-text">{worstPerformer ? worstPerformer.name : 'No data'}</div>
          {worstPerformer && (
            <div className={`stat-delta tabular ${worstPerformer.change >= 0 ? 'text-success' : 'text-danger'}`}>
              {worstPerformer.change > 0 ? '+' : ''}
              {worstPerformer.change.toFixed(2)}% vs average cost
            </div>
          )}
        </div>
      </div>

      <div className="portfolio-main-grid">
        <div className="card">
          <div className="card-header">
            <h2 className="card-title">Asset allocation</h2>
          </div>
          <div className="card-body">
            <div className="portfolio-pie-wrap">
              <ResponsiveContainer width="100%" height={220}>
                <PieChart>
                  <Pie
                    data={assetAllocation}
                    cx="50%"
                    cy="50%"
                    innerRadius={56}
                    outerRadius={84}
                    paddingAngle={4}
                    dataKey="value"
                    stroke="none"
                  >
                    {assetAllocation.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value) => formatCurrency(value)}
                    contentStyle={{
                      background: '#ffffff',
                      border: '1px solid rgba(23, 23, 23, 0.14)',
                      borderRadius: '8px',
                      boxShadow: '0 8px 24px rgba(0, 0, 0, 0.06)',
                      fontSize: '13px',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="allocation-legend">
              {assetAllocation.map((asset) => (
                <div key={asset.name} className="allocation-legend-row">
                  <div className="allocation-legend-label">
                    <span className="allocation-dot" style={{ backgroundColor: asset.color }} />
                    <span>{asset.name}</span>
                  </div>
                  <div className="tabular font-medium">
                    {((asset.value / totalWithCash) * 100).toFixed(1)}%
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h2 className="card-title">ZSE holdings</h2>
            <span className="mono text-muted" style={{ fontSize: '0.75rem' }}>
              {holdings.length} positions
            </span>
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Asset</th>
                  <th className="th-right">Shares</th>
                  <th className="th-right">Avg cost</th>
                  <th className="th-right">Market price</th>
                  <th className="th-right">Total value</th>
                  <th className="th-right">Return</th>
                </tr>
              </thead>
              <tbody>
                {holdings.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="portfolio-empty">
                      No active holdings found in database
                    </td>
                  </tr>
                ) : (
                  holdings.map((h) => {
                    const [symbol, suffix] = h.ticker.includes('.')
                      ? [h.ticker.split('.')[0], `.${h.ticker.split('.')[1]}`]
                      : [h.ticker, ''];
                    return (
                      <tr key={h.ticker}>
                        <td>
                          <div className="ticker-cell">
                            <span>{symbol}</span>
                            {suffix && <span className="ticker-suffix">{suffix}</span>}
                          </div>
                          <div className="holding-name">{h.name}</div>
                        </td>
                        <td className="td-right mono">{h.shares.toLocaleString()}</td>
                        <td className="td-right mono">{formatCurrency(h.avgPrice)}</td>
                        <td className="td-right mono font-medium">{formatCurrency(h.currentPrice)}</td>
                        <td className="td-right mono font-medium">{formatCurrency(h.value)}</td>
                        <td className="td-right">
                          <span className={`status-badge tabular ${h.change >= 0 ? 'positive' : 'negative'}`}>
                            {h.change >= 0 ? (
                              <TrendingUp size={12} strokeWidth={1.5} />
                            ) : (
                              <TrendingDown size={12} strokeWidth={1.5} />
                            )}
                            {h.change > 0 ? '+' : ''}
                            {h.change.toFixed(2)}%
                          </span>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Portfolio;
