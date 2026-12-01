import { useState } from 'react';
import { Copy, CheckCircle } from 'lucide-react';
import './Pages.css';
import './Portfolio.css';

const formatCurrency = (val) =>
  `$${Number(val).toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

const referralsList = [
  { id: 1, user: 'Tariro Moyo', date: '2026-06-25', status: 'Active', commission: 250 },
  { id: 2, user: 'Rudo Chikwanda', date: '2026-06-20', status: 'Registered', commission: 0 },
  { id: 3, user: 'Tatenda Ndlovu', date: '2026-06-15', status: 'Active', commission: 1250 },
  { id: 4, user: 'Farai Mutasa', date: '2026-06-02', status: 'Active', commission: 50 },
];

const Referrals = () => {
  const [copied, setCopied] = useState(false);
  const refLink = 'https://wealthsprout.co.zw/register?ref=ws_4821';

  const handleCopy = () => {
    navigator.clipboard.writeText(refLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="page-container animate-fade-in">
      <header className="page-header">
        <div>
          <h1 className="page-title">Referrals</h1>
          <p className="page-subtitle">Invite investors and track referral commissions</p>
        </div>
      </header>

      <div className="portfolio-stats-grid">
        <div className="card card-body stat-card">
          <div className="stat-label">Total referrals</div>
          <div className="stat-figure tabular">12</div>
          <div className="stat-delta text-muted">4 joined in June</div>
        </div>
        <div className="card card-body stat-card">
          <div className="stat-label">Active investors</div>
          <div className="stat-figure tabular">3</div>
          <div className="stat-delta text-muted">Funded accounts</div>
        </div>
        <div className="card card-body stat-card">
          <div className="stat-label">Total commission</div>
          <div className="stat-figure tabular text-success">{formatCurrency(1550)}</div>
          <div className="stat-delta text-muted">5% Tier 1 · 2% Tier 2 · 1% Tier 3</div>
        </div>
      </div>

      <div className="card card-body stack-md">
        <h2 className="card-title">Referral link</h2>
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <input type="text" value={refLink} readOnly className="input-field mono" style={{ flex: 1, minWidth: '240px' }} />
          <button type="button" onClick={handleCopy} className="btn-primary">
            {copied ? (
              <>
                <CheckCircle size={16} strokeWidth={1.5} />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy size={16} strokeWidth={1.5} />
                <span>Copy link</span>
              </>
            )}
          </button>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Recent referrals</h2>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Investor</th>
                <th>Date joined</th>
                <th>Status</th>
                <th className="th-right">Commission</th>
              </tr>
            </thead>
            <tbody>
              {referralsList.map((ref) => (
                <tr key={ref.id}>
                  <td className="font-medium">{ref.user}</td>
                  <td className="mono text-muted">{ref.date}</td>
                  <td>
                    <span className={`status-badge ${ref.status === 'Active' ? 'positive' : 'neutral'}`}>
                      {ref.status}
                    </span>
                  </td>
                  <td className={`td-right mono ${ref.commission > 0 ? 'text-success font-medium' : 'text-muted'}`}>
                    {formatCurrency(ref.commission)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Referrals;
