import { Plus } from 'lucide-react';
import './Pages.css';

const connectedAccounts = [
  { id: 1, name: 'Personal checking', mask: 'Ending in 4821', institution: 'CABS Zimbabwe', status: 'Active' },
  { id: 2, name: 'Reserve savings', mask: 'Ending in 9932', institution: 'Stanbic Bank', status: 'Active' },
];

const Accounts = () => {
  return (
    <div className="page-container animate-fade-in">
      <header className="page-header">
        <div>
          <h1 className="page-title">Accounts</h1>
          <p className="page-subtitle">Bank accounts connected for deposits and withdrawals</p>
        </div>
        <button type="button" className="btn-primary">
          <Plus size={16} strokeWidth={1.5} />
          <span>Link account</span>
        </button>
      </header>

      <div className="narrow-column stack-md">
        {connectedAccounts.map((acc) => (
          <div key={acc.id} className="card account-row-card">
            <div>
              <div className="account-row-name">{acc.name}</div>
              <div className="account-row-mask mono">
                {acc.institution} · {acc.mask}
              </div>
            </div>
            <span className="status-badge positive">{acc.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Accounts;
