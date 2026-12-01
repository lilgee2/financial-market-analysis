import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { MessageSquare, X } from 'lucide-react';
import { AuthProvider, useAuth } from './context/AuthContext';
import Sidebar from './components/Sidebar';
import TopNavbar from './components/TopNavbar';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Markets from './pages/Markets';
import Portfolio from './pages/Portfolio';
import Accounts from './pages/Accounts';
import Statements from './pages/Statements';
import Settings from './pages/Settings';
import Goals from './pages/Goals';
import Funding from './pages/Funding';
import Packages from './pages/Packages';
import Referrals from './pages/Referrals';
import Support from './pages/Support';
import './App.css';

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  const [chatOpen, setChatOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  if (loading) {
    return (
      <div style={{ padding: '48px 24px', color: 'var(--text-secondary)', textAlign: 'center' }}>
        Loading workspace
      </div>
    );
  }

  if (!isAuthenticated) return <Navigate to="/login" replace />;

  return (
    <div className="app-container">
      <Sidebar isOpen={mobileNavOpen} onClose={() => setMobileNavOpen(false)} />
      <main className="main-content">
        <TopNavbar onOpenMenu={() => setMobileNavOpen(true)} />
        <div className="main-inner">{children}</div>

        <div className="support-launcher">
          {chatOpen ? (
            <div className="support-drawer" role="dialog" aria-label="Support chat">
              <div className="support-drawer-header">
                <span className="support-drawer-title">
                  <span className="live-dot" />
                  Support desk
                </span>
                <button
                  type="button"
                  onClick={() => setChatOpen(false)}
                  className="support-drawer-close"
                  aria-label="Close support chat"
                >
                  <X size={16} strokeWidth={1.5} />
                </button>
              </div>
              <div className="support-drawer-body">
                <div className="support-message">
                  How can we help with your account today?
                </div>
              </div>
              <div className="support-drawer-footer">
                <input
                  type="text"
                  placeholder="Write a message"
                  className="input-field"
                />
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setChatOpen(true)}
              className="support-trigger"
              aria-label="Open support chat"
            >
              <MessageSquare size={16} strokeWidth={1.5} />
              <span>Support</span>
            </button>
          )}
        </div>
      </main>
    </div>
  );
};

const App = () => {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/markets" element={<ProtectedRoute><Markets /></ProtectedRoute>} />
          <Route path="/portfolio" element={<ProtectedRoute><Portfolio /></ProtectedRoute>} />
          <Route path="/accounts" element={<ProtectedRoute><Accounts /></ProtectedRoute>} />
          <Route path="/statements" element={<ProtectedRoute><Statements /></ProtectedRoute>} />
          <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
          <Route path="/goals" element={<ProtectedRoute><Goals /></ProtectedRoute>} />
          <Route path="/funding" element={<ProtectedRoute><Funding /></ProtectedRoute>} />
          <Route path="/packages" element={<ProtectedRoute><Packages /></ProtectedRoute>} />
          <Route path="/referrals" element={<ProtectedRoute><Referrals /></ProtectedRoute>} />
          <Route path="/support" element={<ProtectedRoute><Support /></ProtectedRoute>} />
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
};

export default App;
