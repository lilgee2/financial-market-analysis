import { useState, useEffect, useMemo } from 'react';
import axios from 'axios';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Filter, Download } from 'lucide-react';
import GlossaryTooltip from '../components/GlossaryTooltip';
import './Markets.css';

const assetSeries = {
  'TIG.zw': [144.2, 145.8, 145.1, 146.9, 148.4, 147.9, 149.2, 150.6, 151.1, 152.4],
  'REV.zw': [214.0, 215.5, 213.8, 216.2, 218.0, 217.4, 219.1, 220.5, 221.2, 222.8],
  Innscor: [292.5, 294.0, 296.2, 295.4, 297.8, 299.1, 298.6, 300.4, 301.9, 303.2],
};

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

const Markets = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedAsset, setSelectedAsset] = useState('TIG.zw');
  const [searchQuery, setSearchQuery] = useState('');

  const chartData = useMemo(() => {
    const prices = assetSeries[selectedAsset] || assetSeries['TIG.zw'];
    const baseDate = new Date('2026-06-20T00:00:00');
    return prices.map((price, idx) => {
      const d = new Date(baseDate);
      d.setDate(baseDate.getDate() + idx);
      return {
        date: d.toISOString().split('T')[0],
        price,
      };
    });
  }, [selectedAsset]);

  useEffect(() => {
    axios
      .get('http://localhost:8000/api/market/reits')
      .then((res) => {
        setData(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const filteredData = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return data;
    return data.filter((item) => String(item.ticker || '').toLowerCase().includes(q));
  }, [data, searchQuery]);

  return (
    <div className="page-container animate-fade-in">
      <header className="page-header">
        <div>
          <h1 className="page-title">Markets</h1>
          <p className="page-subtitle">
            Historical trends and scraped{' '}
            <GlossaryTooltip
              term="ZSE"
              explanation="Zimbabwe Stock Exchange. The primary stock exchange in Zimbabwe."
            >
              ZSE
            </GlossaryTooltip>{' '}
            asset records
          </p>
        </div>
        <div className="page-actions">
          <button type="button" className="btn-outline">
            <Filter size={16} strokeWidth={1.5} />
            <span>Filter</span>
          </button>
          <button type="button" className="btn-primary">
            <Download size={16} strokeWidth={1.5} />
            <span>Export report</span>
          </button>
        </div>
      </header>

      <div className="card">
        <div className="card-header">
          <div className="markets-chart-title">
            <h2 className="card-title">Historical asset trend</h2>
            <span className="ticker-suffix">{selectedAsset}</span>
          </div>
          <select
            className="select-field markets-asset-select"
            value={selectedAsset}
            onChange={(e) => setSelectedAsset(e.target.value)}
            aria-label="Select asset"
          >
            <option value="TIG.zw">TIG.zw</option>
            <option value="REV.zw">REV.zw</option>
            <option value="Innscor">Innscor</option>
          </select>
        </div>

        <div className="markets-chart-body">
          {loading ? (
            <div className="markets-loading">Loading market chart</div>
          ) : (
            <ResponsiveContainer width="100%" height={320}>
              <LineChart data={chartData} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(23, 23, 23, 0.07)" vertical={false} />
                <XAxis
                  dataKey="date"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: '#737373', fontFamily: 'var(--font-mono)' }}
                  tickMargin={8}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: '#737373', fontFamily: 'var(--font-mono)' }}
                  tickFormatter={(v) => `$${v}`}
                  width={56}
                />
                <Tooltip
                  formatter={(value) => [`$${Number(value).toFixed(2)}`, selectedAsset]}
                  contentStyle={{
                    background: '#ffffff',
                    border: '1px solid rgba(23, 23, 23, 0.14)',
                    borderRadius: '8px',
                    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.06)',
                    fontSize: '13px',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="price"
                  stroke="#166534"
                  strokeWidth={2}
                  dot={{ r: 3, fill: '#166534', strokeWidth: 0 }}
                  activeDot={{ r: 5, fill: '#166534' }}
                />
              </LineChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <div className="markets-chart-title">
            <h2 className="card-title">Asset data grid</h2>
            <span className="live-indicator">
              <span className="live-dot" />
              {filteredData.length} records
            </span>
          </div>
          <div className="markets-search-wrap">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter by ticker"
              className="input-field"
              aria-label="Filter by ticker"
            />
          </div>
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Scraped at</th>
                <th>Ticker</th>
                <th>Category</th>
                <th className="th-right">Price</th>
                <th className="th-right">Status</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="5" className="markets-empty">
                    Loading grid data
                  </td>
                </tr>
              ) : filteredData.length === 0 ? (
                <tr>
                  <td colSpan="5" className="markets-empty">
                    No matching ZSE records found
                  </td>
                </tr>
              ) : (
                filteredData.map((item, i) => (
                  <tr key={`${item.ticker}-${i}`}>
                    <td className="mono text-secondary">{item.date}</td>
                    <td>{renderTicker(item.ticker)}</td>
                    <td>
                      <GlossaryTooltip
                        term="REIT"
                        explanation="Real Estate Investment Trust. A company that owns or finances income-producing real estate."
                      >
                        REIT
                      </GlossaryTooltip>
                    </td>
                    <td className="td-right mono">${(item.price / 100).toFixed(2)}</td>
                    <td className="td-right">
                      <span className="status-badge positive">Synced</span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Markets;
