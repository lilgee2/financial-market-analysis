import { useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip } from 'recharts';
import { useNavigate } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import './PortfolioSummary.css';

const allocationData = [
  { name: 'Equities', value: 18, color: '#166534' },
  { name: 'Bonds', value: 3, color: '#525252' },
  { name: 'REITs', value: 3, color: '#a3a3a3' },
];

const trendData = [
  { name: 'Mon', value: 4000 },
  { name: 'Tue', value: 3800 },
  { name: 'Wed', value: 4600 },
  { name: 'Thu', value: 4500 },
  { name: 'Fri', value: 5200 },
  { name: 'Sat', value: 5400 },
  { name: 'Sun', value: 5800 },
];

const assetData = {
  All: { balance: '$285,450.00', perf: '+1.25% vs yesterday', gl: '+$3,520.00 today', trend: trendData },
  Stocks: {
    balance: '$185,200.00',
    perf: '+2.10% vs yesterday',
    gl: '+$3,808.00 today',
    trend: trendData.map((t) => ({ ...t, value: Math.round(t.value * 0.65) })),
  },
  'Real Estate': {
    balance: '$75,000.00',
    perf: '+0.50% vs yesterday',
    gl: '+$373.00 today',
    trend: trendData.map((t) => ({ ...t, value: Math.round(t.value * 0.25) })),
  },
  Bonds: {
    balance: '$25,250.00',
    perf: '+0.10% vs yesterday',
    gl: '+$25.00 today',
    trend: trendData.map((t) => ({ ...t, value: Math.round(t.value * 0.1) })),
  },
};

const PortfolioSummary = ({ type }) => {
  const navigate = useNavigate();
  const [selectedAsset, setSelectedAsset] = useState('All');

  if (type === 'goals') {
    return (
      <div className="card h-100">
        <div className="card-header">
          <h2 className="card-title">Goals</h2>
          <button type="button" className="summary-link-btn" onClick={() => navigate('/goals')}>
            <span>Manage</span>
            <ChevronRight size={14} strokeWidth={1.5} />
          </button>
        </div>

        <div className="goals-summary-body">
          <div className="goal-summary-item">
            <div className="goal-summary-row">
              <span className="goal-summary-name">Target annual return</span>
              <span className="tabular goal-summary-values">
                <span className="text-success font-medium">12.0%</span> / 15.0%
              </span>
            </div>
            <div className="goal-track">
              <div className="goal-fill" style={{ width: '80%' }} />
            </div>
            <div className="goal-caption tabular">80.0% of target reached</div>
          </div>

          <div className="goal-summary-item">
            <div className="goal-summary-row">
              <span className="goal-summary-name">Total profit target</span>
              <span className="tabular goal-summary-values">
                <span className="text-success font-medium">$3,200.00</span> / $5,000.00
              </span>
            </div>
            <div className="goal-track">
              <div className="goal-fill" style={{ width: '64%' }} />
            </div>
            <div className="goal-caption tabular">64.0% of target reached</div>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'allocation') {
    return (
      <div className="card h-100">
        <div className="card-header">
          <h2 className="card-title">Asset allocation</h2>
        </div>
        <div className="allocation-content">
          <ResponsiveContainer width="50%" height={150}>
            <PieChart>
              <Pie
                data={allocationData}
                cx="50%"
                cy="50%"
                innerRadius={32}
                outerRadius={58}
                paddingAngle={4}
                dataKey="value"
                stroke="none"
              >
                {allocationData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="legend">
            {allocationData.map((item, i) => (
              <div key={i} className="legend-item">
                <span className="dot" style={{ backgroundColor: item.color }} />
                <span className="tabular">
                  {item.name} ({item.value})
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (type === 'overview') {
    const currentAsset = assetData[selectedAsset] || assetData.All;

    return (
      <div className="card h-100">
        <div className="card-header">
          <h2 className="card-title">Total portfolio value</h2>
          <select
            value={selectedAsset}
            onChange={(e) => setSelectedAsset(e.target.value)}
            className="select-field summary-asset-select"
            aria-label="Filter asset class"
          >
            <option value="All">All assets</option>
            <option value="Stocks">Equities</option>
            <option value="Real Estate">REITs</option>
            <option value="Bonds">Bonds</option>
          </select>
        </div>
        <div
          className="overview-content"
          onClick={() => navigate('/portfolio')}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') navigate('/portfolio');
          }}
        >
          <div className="overview-stats">
            <div className="balance-label">Account balance</div>
            <div className="balance-amount tabular">{currentAsset.balance}</div>
            <div className="perf-stats">
              <div>
                <div className="perf-label">Daily change</div>
                <div className="text-success font-medium tabular">{currentAsset.perf}</div>
              </div>
              <div>
                <div className="perf-label">Net gain</div>
                <div className="text-success font-medium tabular">{currentAsset.gl}</div>
              </div>
            </div>
          </div>
          <div className="overview-chart">
            <ResponsiveContainer width="100%" height={124}>
              <LineChart data={currentAsset.trend} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                <XAxis
                  dataKey="name"
                  stroke="#737373"
                  tick={{ fontSize: 11, fontFamily: 'var(--font-mono)' }}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  stroke="#737373"
                  tick={{ fontSize: 11, fontFamily: 'var(--font-mono)' }}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(v) => `$${v}`}
                  width={52}
                />
                <Tooltip
                  formatter={(value) => [`$${Number(value).toLocaleString()}`, 'Value']}
                  contentStyle={{
                    background: '#ffffff',
                    border: '1px solid rgba(23, 23, 23, 0.14)',
                    borderRadius: '8px',
                    fontSize: '12px',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="#166534"
                  strokeWidth={2}
                  dot={false}
                  activeDot={{ r: 4, fill: '#166534' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    );
  }

  return null;
};

export default PortfolioSummary;
