import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Leaf, Eye, EyeOff, ArrowRight } from 'lucide-react';
import './Login.css';

const sampleLedger = [
  { ticker: 'CBZ', suffix: '.zw', name: 'CBZ Holdings', price: '$1,250.00' },
  { ticker: 'TIG', suffix: '.zw', name: 'Tigere Property REIT', price: '$52.00' },
  { ticker: 'REV', suffix: '.zw', name: 'Revitus Property REIT', price: '$45.00' },
];

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    const success = await login(username, password);
    if (success) {
      navigate('/dashboard');
    } else {
      setError('Enter a valid email or username and password');
    }
  };

  return (
    <div className="login-page">
      <aside className="login-sidebar">
        <div className="login-brand">
          <span className="brand-mark">
            <Leaf size={20} strokeWidth={1.75} />
          </span>
          <span className="login-brand-name">WealthSprout</span>
        </div>

        <div className="login-summary">
          <h1>Zimbabwe equities and REITs in one calm ledger</h1>
          <p>
            Track Zimbabwe Stock Exchange prices, portfolio allocation, investment goals, and
            funding transfers from a single workspace.
          </p>

          <div className="login-preview-card">
            <div className="login-preview-header">
              <span>Tracked ZSE instruments</span>
              <span className="live-indicator">
                <span className="live-dot" />
                Live feed
              </span>
            </div>
            <div className="login-preview-rows">
              {sampleLedger.map((item) => (
                <div key={item.ticker} className="login-preview-row">
                  <div>
                    <div className="ticker-cell">
                      <span>{item.ticker}</span>
                      <span className="ticker-suffix">{item.suffix}</span>
                    </div>
                    <div className="login-preview-name">{item.name}</div>
                  </div>
                  <div className="mono">{item.price}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="login-meta">
          Local workspace connected to FastAPI on port 8000
        </div>
      </aside>

      <main className="login-content">
        <div className="login-form-container card animate-fade-in">
          <div className="login-form-head">
            <h2>Sign in to WealthSprout</h2>
            <p className="form-subtitle">
              Enter any non-empty username and password to open the local demo session
            </p>
          </div>

          {error && <div className="error-message" role="alert">{error}</div>}

          <form onSubmit={handleLogin}>
            <div className="input-group">
              <label htmlFor="login-username" className="input-label">
                Email or username
              </label>
              <input
                id="login-username"
                type="text"
                className="input-field input-lg"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="name@example.com"
                autoComplete="username"
                required
              />
            </div>

            <div className="input-group">
              <label htmlFor="login-password" className="input-label">
                Password
              </label>
              <div className="password-input-wrapper">
                <input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  className="input-field input-lg"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  autoComplete="current-password"
                  required
                />
                <button
                  type="button"
                  className="toggle-password"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff size={16} strokeWidth={1.5} /> : <Eye size={16} strokeWidth={1.5} />}
                </button>
              </div>
            </div>

            <button type="submit" className="btn-primary btn-lg login-btn">
              <span>Sign in</span>
              <ArrowRight size={16} strokeWidth={1.5} />
            </button>
          </form>
        </div>
      </main>
    </div>
  );
};

export default Login;
