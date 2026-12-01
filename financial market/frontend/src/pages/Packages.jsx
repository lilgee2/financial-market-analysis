import { useState } from 'react';
import { CheckCircle } from 'lucide-react';
import './Pages.css';

const formatCurrency = (val) =>
  `$${Number(val).toLocaleString(undefined, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

const plans = [
  { id: 'income', name: 'Fixed Income Mandate', min: 500, max: 4999, returnPct: 6.5, days: 90 },
  { id: 'balanced', name: 'Balanced ZSE Mandate', min: 5000, max: 19999, returnPct: 11.0, days: 180 },
  { id: 'reit', name: 'REIT & Equity Mandate', min: 20000, max: 250000, returnPct: 14.5, days: 365 },
];

const Packages = () => {
  const [balance, setBalance] = useState(285450.0);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [investAmount, setInvestAmount] = useState('');
  const [activeInvestments, setActiveInvestments] = useState([
    { id: 1, plan: 'Balanced ZSE Mandate', amount: 15000, annualReturn: 11.0, daysElapsed: 120, totalDays: 180, earned: 542.47, status: 'Active' },
    { id: 2, plan: 'Fixed Income Mandate', amount: 2000, annualReturn: 6.5, daysElapsed: 90, totalDays: 90, earned: 32.05, status: 'Completed' },
  ]);
  const [successMsg, setSuccessMsg] = useState('');

  const handleInvest = (e) => {
    e.preventDefault();
    const amount = Number(investAmount);
    if (!selectedPlan || !amount || amount < selectedPlan.min || amount > selectedPlan.max || amount > balance) return;

    setBalance((prev) => prev - amount);
    setActiveInvestments((prev) => [
      {
        id: Date.now(),
        plan: selectedPlan.name,
        amount,
        annualReturn: selectedPlan.returnPct,
        daysElapsed: 0,
        totalDays: selectedPlan.days,
        earned: 0,
        status: 'Active',
      },
      ...prev,
    ]);

    setSuccessMsg(`Allocated ${formatCurrency(amount)} to ${selectedPlan.name}`);
    setTimeout(() => {
      setSuccessMsg('');
      setSelectedPlan(null);
      setInvestAmount('');
    }, 3000);
  };

  return (
    <div className="page-container animate-fade-in">
      <header className="page-header">
        <div>
          <h1 className="page-title">Packages</h1>
          <p className="page-subtitle">Managed allocation mandates with fixed holding terms</p>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Available cash balance</div>
          <div className="tabular font-medium" style={{ fontSize: '1.25rem' }}>
            {formatCurrency(balance)}
          </div>
        </div>
      </header>

      {successMsg && (
        <div className="inline-feedback" role="status">
          <CheckCircle size={16} strokeWidth={1.5} />
          <span>{successMsg}</span>
        </div>
      )}

      <div className="packages-grid">
        {plans.map((plan) => {
          const isSelected = selectedPlan?.id === plan.id;
          return (
            <div
              key={plan.id}
              className={`card package-card ${isSelected ? 'selected' : ''}`}
              onClick={() => setSelectedPlan(plan)}
            >
              <div>
                <h2 className="card-title">{plan.name}</h2>
                <div className="package-rate tabular">
                  {plan.returnPct.toFixed(1)}% <span>annualized target</span>
                </div>

                <ul className="package-specs">
                  <li>
                    <span>Minimum allocation</span>
                    <span className="mono text-primary">{formatCurrency(plan.min)}</span>
                  </li>
                  <li>
                    <span>Maximum allocation</span>
                    <span className="mono text-primary">{formatCurrency(plan.max)}</span>
                  </li>
                  <li>
                    <span>Term length</span>
                    <span className="mono text-primary">{plan.days} days</span>
                  </li>
                  <li>
                    <span>Principal return</span>
                    <span className="text-primary">At maturity</span>
                  </li>
                </ul>
              </div>

              {isSelected ? (
                <form
                  onSubmit={handleInvest}
                  className="stack-sm"
                  onClick={(e) => e.stopPropagation()}
                >
                  <input
                    type="number"
                    min={plan.min}
                    max={Math.min(plan.max, balance)}
                    value={investAmount}
                    onChange={(e) => setInvestAmount(e.target.value)}
                    placeholder={`Amount (${formatCurrency(plan.min)} minimum)`}
                    className="input-field"
                    autoFocus
                  />
                  <button type="submit" className="btn-primary" style={{ width: '100%' }}>
                    Confirm allocation
                  </button>
                </form>
              ) : (
                <button type="button" className="btn-outline" style={{ width: '100%' }}>
                  Select mandate
                </button>
              )}
            </div>
          );
        })}
      </div>

      <div className="card">
        <div className="card-header">
          <h2 className="card-title">Active allocations</h2>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Mandate</th>
                <th className="th-right">Principal</th>
                <th className="th-right">Target yield</th>
                <th>Term progress</th>
                <th className="th-right">Accrued return</th>
                <th className="th-right">Status</th>
              </tr>
            </thead>
            <tbody>
              {activeInvestments.map((inv) => {
                const pct = inv.totalDays > 0 ? (inv.daysElapsed / inv.totalDays) * 100 : 0;
                return (
                  <tr key={inv.id}>
                    <td className="font-medium">{inv.plan}</td>
                    <td className="td-right mono">{formatCurrency(inv.amount)}</td>
                    <td className="td-right mono text-success">{inv.annualReturn.toFixed(1)}%</td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: '140px' }}>
                        <div className="goal-track" style={{ flex: 1 }}>
                          <div className="goal-fill" style={{ width: `${pct}%` }} />
                        </div>
                        <span className="mono text-muted" style={{ fontSize: '0.75rem' }}>
                          {inv.daysElapsed}/{inv.totalDays}d
                        </span>
                      </div>
                    </td>
                    <td className="td-right mono text-success">+{formatCurrency(inv.earned)}</td>
                    <td className="td-right">
                      <span className={`status-badge ${inv.status === 'Active' ? 'warning' : 'positive'}`}>
                        {inv.status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Packages;
