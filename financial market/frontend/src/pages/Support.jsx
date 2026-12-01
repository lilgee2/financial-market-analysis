import { useState } from 'react';
import { CheckCircle, Clock } from 'lucide-react';
import './Pages.css';

const faqs = [
  {
    q: 'How long do withdrawals take?',
    a: 'Bank transfers settle within 1 to 3 business days depending on your clearing bank.',
  },
  {
    q: 'Can I exit an active investment mandate early?',
    a: 'Fixed-term mandates remain locked until the stated maturity date.',
  },
  {
    q: 'Why is my account unverified?',
    a: 'Upload a government-issued ID and proof of residence under Settings to lift account limits.',
  },
];

const Support = () => {
  const [activeTab, setActiveTab] = useState('tickets');
  const [subject, setSubject] = useState('');
  const [category, setCategory] = useState('Deposit issue');
  const [message, setMessage] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const [tickets, setTickets] = useState([
    { id: '#TKT-9921', subject: 'Wire transfer confirmation pending', category: 'Deposit issue', status: 'Resolved', date: '2026-06-25' },
    { id: '#TKT-9945', subject: 'Question on REIT & Equity Mandate term', category: 'General inquiry', status: 'Open', date: '2026-06-29' },
  ]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!subject || !message) return;

    const nextId = `#TKT-${9946 + tickets.length}`;
    setTickets([
      {
        id: nextId,
        subject,
        category,
        status: 'Open',
        date: new Date().toISOString().split('T')[0],
      },
      ...tickets,
    ]);

    setSuccessMsg(`Support ticket ${nextId} submitted`);
    setTimeout(() => {
      setSuccessMsg('');
      setActiveTab('tickets');
      setSubject('');
      setMessage('');
    }, 2500);
  };

  return (
    <div className="page-container animate-fade-in">
      <header className="page-header">
        <div>
          <h1 className="page-title">Support</h1>
          <p className="page-subtitle">Review active support tickets or submit a new request</p>
        </div>
      </header>

      <div className="split-grid-aside">
        <div className="card">
          <div className="tabs-bar">
            <button
              type="button"
              className={activeTab === 'tickets' ? 'active' : ''}
              onClick={() => setActiveTab('tickets')}
            >
              My tickets
            </button>
            <button
              type="button"
              className={activeTab === 'new' ? 'active' : ''}
              onClick={() => setActiveTab('new')}
            >
              Open new ticket
            </button>
          </div>

          {successMsg && (
            <div style={{ padding: '16px 20px 0' }}>
              <div className="inline-feedback" role="status">
                <CheckCircle size={16} strokeWidth={1.5} />
                <span>{successMsg}</span>
              </div>
            </div>
          )}

          {activeTab === 'tickets' ? (
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Ticket</th>
                    <th>Subject</th>
                    <th>Category</th>
                    <th>Updated</th>
                    <th className="th-right">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {tickets.map((ticket) => (
                    <tr key={ticket.id}>
                      <td className="mono font-medium">{ticket.id}</td>
                      <td className="font-medium">{ticket.subject}</td>
                      <td className="text-secondary">{ticket.category}</td>
                      <td className="mono text-muted">{ticket.date}</td>
                      <td className="td-right">
                        <span className={`status-badge ${ticket.status === 'Open' ? 'warning' : 'positive'}`}>
                          {ticket.status === 'Open' ? <Clock size={12} strokeWidth={1.5} /> : <CheckCircle size={12} strokeWidth={1.5} />}
                          {ticket.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="card-body">
              <form onSubmit={handleSubmit} className="stack-md" style={{ maxWidth: '560px' }}>
                <div>
                  <label htmlFor="ticket-category" className="input-label" style={{ marginBottom: '6px' }}>Category</label>
                  <select
                    id="ticket-category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="select-field"
                  >
                    <option value="Deposit issue">Deposit issue</option>
                    <option value="Withdrawal issue">Withdrawal issue</option>
                    <option value="Account verification">Account verification</option>
                    <option value="Investment mandates">Investment mandates</option>
                    <option value="General inquiry">General inquiry</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="ticket-subject" className="input-label" style={{ marginBottom: '6px' }}>Subject</label>
                  <input
                    id="ticket-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Short summary of the request"
                    required
                    className="input-field"
                  />
                </div>

                <div>
                  <label htmlFor="ticket-message" className="input-label" style={{ marginBottom: '6px' }}>Message</label>
                  <textarea
                    id="ticket-message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Include relevant dates, tickers, or transfer references"
                    required
                    rows="5"
                    className="textarea-field"
                  />
                </div>

                <div>
                  <button type="submit" className="btn-primary">Submit ticket</button>
                </div>
              </form>
            </div>
          )}
        </div>

        <div className="card">
          <div className="card-header">
            <h2 className="card-title">Frequently asked</h2>
          </div>
          <div className="card-body stack-md">
            {faqs.map((faq, i) => (
              <div
                key={i}
                style={{
                  paddingBottom: i < faqs.length - 1 ? '16px' : '0',
                  borderBottom: i < faqs.length - 1 ? '1px solid var(--border-color)' : 'none',
                }}
              >
                <div className="font-medium" style={{ marginBottom: '4px' }}>{faq.q}</div>
                <div className="text-secondary" style={{ fontSize: '0.8125rem', lineHeight: 1.5 }}>{faq.a}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Support;
