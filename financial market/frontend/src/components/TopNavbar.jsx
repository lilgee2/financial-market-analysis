import { Bell, Search, LogOut, Menu } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './TopNavbar.css';

const TopNavbar = ({ onOpenMenu }) => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="top-navbar">
      <div className="topbar-left">
        <button
          type="button"
          className="mobile-menu-btn"
          onClick={onOpenMenu}
          aria-label="Open navigation"
        >
          <Menu size={18} strokeWidth={1.5} />
        </button>

        <div className="search-container">
          <Search size={16} strokeWidth={1.5} className="search-icon" />
          <input type="text" placeholder="Search" className="search-input" aria-label="Search" />
        </div>
      </div>

      <div className="nav-actions">
        <button
          type="button"
          onClick={() => navigate('/settings')}
          className="kyc-status-link"
        >
          <span className="kyc-dot" />
          <span>Verification pending</span>
        </button>

        <button type="button" className="icon-btn" aria-label="Notifications">
          <Bell size={18} strokeWidth={1.5} />
        </button>

        <button type="button" className="signout-btn" onClick={logout}>
          <LogOut size={16} strokeWidth={1.5} />
          <span>Sign out</span>
        </button>
      </div>
    </header>
  );
};

export default TopNavbar;
