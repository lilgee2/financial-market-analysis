import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  LineChart,
  Briefcase,
  CreditCard,
  FileText,
  Settings,
  Leaf,
  Target,
  ArrowRightLeft,
  TrendingUp,
  Users,
  LifeBuoy,
  X
} from 'lucide-react';
import './Sidebar.css';

const navGroups = [
  {
    label: 'Workspace',
    items: [
      { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
      { to: '/markets', label: 'Markets', icon: LineChart },
      { to: '/portfolio', label: 'Portfolio', icon: Briefcase },
    ],
  },
  {
    label: 'Planning & cash',
    items: [
      { to: '/goals', label: 'Goals', icon: Target },
      { to: '/funding', label: 'Funding', icon: ArrowRightLeft },
      { to: '/accounts', label: 'Accounts', icon: CreditCard },
      { to: '/packages', label: 'Packages', icon: TrendingUp },
    ],
  },
  {
    label: 'Account',
    items: [
      { to: '/statements', label: 'Statements', icon: FileText },
      { to: '/referrals', label: 'Referrals', icon: Users },
      { to: '/support', label: 'Support', icon: LifeBuoy },
    ],
  },
];

const Sidebar = ({ isOpen, onClose }) => {
  return (
    <>
      {isOpen && <div className="sidebar-backdrop" onClick={onClose} aria-hidden="true" />}
      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <div className="brand-lockup">
            <span className="brand-mark">
              <Leaf size={18} strokeWidth={1.75} />
            </span>
            <span className="brand-title">WealthSprout</span>
          </div>
          <button
            type="button"
            className="sidebar-close-btn"
            onClick={onClose}
            aria-label="Close navigation"
          >
            <X size={18} strokeWidth={1.5} />
          </button>
        </div>

        <nav className="sidebar-nav" aria-label="Main navigation">
          {navGroups.map((group) => (
            <div key={group.label} className="nav-group">
              <div className="nav-section-label">{group.label}</div>
              <div className="nav-group-items">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      onClick={onClose}
                      className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}
                    >
                      <span className="nav-icon-box">
                        <Icon size={18} strokeWidth={1.5} />
                      </span>
                      <span className="nav-label">{item.label}</span>
                    </NavLink>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        <div className="sidebar-footer">
          <NavLink
            to="/settings"
            onClick={onClose}
            className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}
          >
            <span className="nav-icon-box">
              <Settings size={18} strokeWidth={1.5} />
            </span>
            <span className="nav-label">Settings</span>
          </NavLink>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
