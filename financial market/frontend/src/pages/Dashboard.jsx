import { useState } from 'react';
import PortfolioSummary from '../components/PortfolioSummary';
import RecentActivity from '../components/RecentActivity';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import './Dashboard.css';

const fullPerformanceData = [
  { name: 'Jul', value: 200000 },
  { name: 'Aug', value: 210000 },
  { name: 'Sep', value: 215000 },
  { name: 'Oct', value: 225000 },
  { name: 'Nov', value: 230000 },
  { name: 'Dec', value: 238000 },
  { name: 'Jan', value: 240000 },
  { name: 'Feb', value: 245000 },
  { name: 'Mar', value: 242000 },
  { name: 'Apr', value: 258000 },
  { name: 'May', value: 265000 },
  { name: 'Jun', value: 285450 },
];

const Dashboard = () => {
  const [timeRange, setTimeRange] = useState('6M');

  const getFilteredData = () => {
    switch (timeRange) {
      case '3M':
        return fullPerformanceData.slice(-3);
      case '6M':
        return fullPerformanceData.slice(-6);
      case '1Y':
        return fullPerformanceData;
      default:
        return fullPerformanceData.slice(-6);
    }
  };

  return (
    <div className="page-container animate-fade-in">
      <header className="page-header">
        <div>
          <h1 className="page-title">Dashboard</h1>
          <p className="page-subtitle">Portfolio balance, goal progress, and ZSE activity</p>
        </div>
        <span className="live-indicator">
          <span className="live-dot" />
          ZSE feed active
        </span>
      </header>

      <div className="dashboard-grid">
        <div className="widget-col-span-7">
          <PortfolioSummary type="overview" />
        </div>
        <div className="widget-col-span-5">
          <PortfolioSummary type="goals" />
        </div>

        <div className="widget-col-span-8">
          <div className="card h-100">
            <div className="card-header">
              <h2 className="card-title">Portfolio performance</h2>
              <select
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                className="select-field dashboard-range-select"
                aria-label="Select performance range"
              >
                <option value="3M">Past 3 months</option>
                <option value="6M">Past 6 months</option>
                <option value="1Y">Past 1 year</option>
              </select>
            </div>
            <div className="dashboard-chart-wrap">
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={getFilteredData()} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(23, 23, 23, 0.07)" />
                  <XAxis
                    dataKey="name"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 12, fill: '#737373', fontFamily: 'var(--font-mono)' }}
                    tickMargin={8}
                  />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 12, fill: '#737373', fontFamily: 'var(--font-mono)' }}
                    tickFormatter={(v) => `$${v / 1000}k`}
                    width={52}
                  />
                  <Tooltip
                    formatter={(value) => [`$${Number(value).toLocaleString()}`, 'Portfolio value']}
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
                    dataKey="value"
                    stroke="#166534"
                    strokeWidth={2}
                    dot={{ r: 3, fill: '#166534', strokeWidth: 0 }}
                    activeDot={{ r: 5, fill: '#166534' }}
                    name="Portfolio value"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="widget-col-span-4">
          <RecentActivity />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
