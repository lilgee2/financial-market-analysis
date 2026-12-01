import { ArrowDownLeft, ArrowUpRight } from 'lucide-react';
import './RecentActivity.css';

const activities = [
  { id: 1, type: 'Dividend payment', date: 'Jun 28, 2026', amount: '+$1,420.00', isPositive: true },
  { id: 2, type: 'REIT distribution', date: 'Jun 21, 2026', amount: '+$640.00', isPositive: true },
  { id: 3, type: 'Equity purchase', date: 'Jun 15, 2026', amount: '-$1,250.00', isPositive: false },
  { id: 4, type: 'Dividend payment', date: 'Jun 08, 2026', amount: '+$890.00', isPositive: true },
  { id: 5, type: 'Account deposit', date: 'Jun 02, 2026', amount: '+$5,000.00', isPositive: true },
  { id: 6, type: 'Equity purchase', date: 'May 27, 2026', amount: '-$780.00', isPositive: false },
];

const RecentActivity = () => {
  return (
    <div className="card h-100">
      <div className="card-header">
        <h2 className="card-title">Recent transactions</h2>
      </div>
      <div className="activity-list">
        {activities.map((item) => (
          <div key={item.id} className="activity-item">
            <div className="activity-icon">
              {item.isPositive ? (
                <ArrowDownLeft size={16} strokeWidth={1.5} />
              ) : (
                <ArrowUpRight size={16} strokeWidth={1.5} />
              )}
            </div>
            <div className="activity-details">
              <div className="activity-title">{item.type}</div>
              <div className="activity-date mono">{item.date}</div>
            </div>
            <div className={`activity-amount tabular ${item.isPositive ? 'text-success' : 'text-danger'}`}>
              {item.amount}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentActivity;
