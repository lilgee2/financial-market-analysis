import { useState } from 'react';
import { ArrowDownLeft, ArrowUpRight, CheckCircle } from 'lucide-react';
import './Pages.css';

const history = [
  { date: '2026-06-28', type: 'Deposit', amount: 5000, method: 'Bank transfer', status: 'Completed' },
  { date: '2026-06-15', type: 'Withdrawal', amount: 1200, method: 'Bank transfer', status: 'Completed' },
  { date: '2026-06-02', type: 'Deposit', amount: 10000, method: 'Wire transfer', status: 'Completed' },
];

const formatCurrency = (val) =>
  `$${Number(val).toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

const Funding = () => {
  const [activeTab, setActiveTab] = useState('deposit');
  const [amount, setAmount] = useState('');
  const [method, setMethod] = useState('bank');
  const [status, setStatus] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!amount || isNaN(amount) || Number(amount) <= 0) return;
    setStatus('success');
    setTimeout(() => {
      setStatus(null);
      setAmount('');
    }, 3000);
  };

  const numericAmount = Number(amount) || 0;
  const fee = method === 'card' ? numericAmount * 0.029 : 0;
  const total = activeTab === 'deposit' ? Math.max(0, numericAmount - fee) : numericAmount + fee;

  return (
    <div className="page-container animate-fade-in">
      <header className="page-header">
        <div>
          <h1 className="page-title">Funding</h1>
          <p className="page-subtitle">Transfer funds to or from your WealthSprout cash balance</p>
        </div>
      </header>

      <div className="split-grid-2">
        <div className="card">
          <div className="tabs-bar">
            <button
              type="button"
              className={activeTab === 'deposit' ? 'active' : ''}
              onClick={() => setActiveTab('deposit')}
            >
              Deposit funds
            </button>
            <button
              type="button"
              className={activeTab === 'withdraw' ? 'active' : ''}
              onClick={() => setActiveTab('withdraw')}
            >
              Withdraw funds
            </button>
          </div>

          <div className="card-body">
            {status === 'success' ? (
              <div className="stack-md" style={{ padding: '24px 0', textAlign: 'center', alignItems: 'center' }}>
                <CheckCircle size={32} strokeWidth={1.5} className="text-success" />
                <h2 className="card-title">Transfer initiated</h2>
                <p className="text-secondary" style={{ maxWidth: '340px' }}>
                  Your {activeTab} of {formatCurrency(numericAmount)} is scheduled and typically settles in 1 to 3 business days.
                </p>
                <button type="button" onClick={() => setStatus(null)} className="btn-outline">
                  Start another transfer
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="stack-lg">
                <div>
                  <label htmlFor="funding-amount" className="input-label" style={{ marginBottom: '6px' }}>
                    Amount (USD)
                  </label>
                  <input
                    id="funding-amount"
                    type="number"
                    min="0.01"
                    step="0.01"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="0.00"
                    required
                    className="input-field funding-amount-input"
                  />
                </div>

                <div>
                  <div className="input-label" style={{ marginBottom: '8px' }}>
                    Payment method
                  </div>
                  <div className="stack-sm">
                    <label className={`method-option ${method === 'bank' ? 'selected' : ''}`}>
                      <input type="radio" name="method" value="bank" checked={method === 'bank'} onChange={() => setMethod('bank')} />
                      <div>
                        <div className="method-title">Bank transfer (ACH)</div>
                        <div className="method-meta">1 to 3 business days · No fee</div>
                      </div>
                    </label>
                    <label className={`method-option ${method === 'card' ? 'selected' : ''}`}>
                      <input type="radio" name="method" value="card" checked={method === 'card'} onChange={() => setMethod('card')} />
                      <div>
                        <div className="method-title">Debit or credit card</div>
                        <div className="method-meta">Instant · 2.9% processing fee</div>
                      </div>
                    </label>
                    <label className={`method-option ${method === 'wire' ? 'selected' : ''}`}>
                      <input type="radio" name="method" value="wire" checked={method === 'wire'} onChange={() => setMethod('wire')} />
                      <div>
                        <div className="method-title">Domestic wire</div>
                        <div className="method-meta">Same business day · No fee</div>
                      </div>
                    </label>
                  </div>
                </div>

                <div className="fee-summary-box">
                  <div className="fee-summary-row">
                    <span>Estimated fee</span>
                    <span className="mono">{formatCurrency(fee)}</span>
                  </div>
                  <div className="fee-summary-total">
                    <span>{activeTab === 'deposit' ? 'Net credit' : 'Total debit'}</span>
                    <span className="mono">{formatCurrency(total)}</span>
                  </div>
                </div>

                <button type="submit" className="btn-primary btn-lg" style={{ width: '100%' }}>
                  {activeTab === 'deposit' ? <ArrowDownLeft size={16} strokeWidth={1.5} /> : <ArrowUpRight size={16} strokeWidth={1.5} />}
                  <span>Confirm {activeTab}</span>
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <h2 className="card-title">Transfer history</h2>
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Transfer</th>
                  <th className="th-right">Amount</th>
                  <th className="th-right">Status</th>
                </tr>
              </thead>
              <tbody>
                {history.map((tx, i) => (
                  <tr key={i}>
                    <td className="mono text-muted">{tx.date}</td>
                    <td>
                      <div className="font-medium">{tx.type}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{tx.method}</div>
                    </td>
                    <td className="td-right mono">{formatCurrency(tx.amount)}</td>
                    <td className="td-right">
                      <span className="status-badge positive">{tx.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Funding;
