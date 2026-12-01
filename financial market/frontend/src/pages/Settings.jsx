import { useState } from 'react';
import { User, Shield, Globe, Key, MonitorSmartphone, UploadCloud, AlertCircle, Clock } from 'lucide-react';
import './Pages.css';

const tabs = [
  { id: 'profile', name: 'Profile details', icon: User },
  { id: 'kyc', name: 'Identity & KYC', icon: Shield },
  { id: 'preferences', name: 'Preferences', icon: Globe },
  { id: 'security', name: 'Security', icon: Key },
  { id: 'activity', name: 'Login activity', icon: MonitorSmartphone },
];

const Settings = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const [kycStatus, setKycStatus] = useState('unverified');

  return (
    <div className="page-container animate-fade-in">
      <header className="page-header">
        <div>
          <h1 className="page-title">Settings</h1>
          <p className="page-subtitle">Manage your profile, verification status, preferences, and security</p>
        </div>
      </header>

      <div className="split-grid-sidebar">
        <div className="card settings-tabs" role="tablist" aria-label="Settings sections">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`settings-tab-btn ${isActive ? 'active' : ''}`}
              >
                <Icon size={16} strokeWidth={1.5} />
                <span>{tab.name}</span>
              </button>
            );
          })}
        </div>

        <div className="card">
          {activeTab === 'profile' && (
            <>
              <div className="card-header">
                <h2 className="card-title">Profile details</h2>
              </div>
              <div className="card-body stack-lg">
                <div className="form-grid-2">
                  <div className="input-group" style={{ marginBottom: 0 }}>
                    <label htmlFor="first-name" className="input-label">First name</label>
                    <input id="first-name" type="text" defaultValue="Tendai" className="input-field" />
                  </div>
                  <div className="input-group" style={{ marginBottom: 0 }}>
                    <label htmlFor="last-name" className="input-label">Last name</label>
                    <input id="last-name" type="text" defaultValue="Chirwa" className="input-field" />
                  </div>
                  <div className="input-group form-col-full" style={{ marginBottom: 0 }}>
                    <label htmlFor="profile-email" className="input-label">Email address</label>
                    <input id="profile-email" type="email" defaultValue="tendai.chirwa@example.co.zw" className="input-field" readOnly />
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      Contact support to update your registered email address
                    </span>
                  </div>
                  <div className="input-group form-col-full" style={{ marginBottom: 0 }}>
                    <label htmlFor="profile-phone" className="input-label">Phone number</label>
                    <input id="profile-phone" type="tel" defaultValue="+263 77 412 8890" className="input-field" />
                  </div>
                </div>
                <div>
                  <button type="button" className="btn-primary">Save changes</button>
                </div>
              </div>
            </>
          )}

          {activeTab === 'kyc' && (
            <>
              <div className="card-header">
                <h2 className="card-title">Identity verification (KYC)</h2>
              </div>
              <div className="card-body">
                <div className="kyc-banner">
                  <div className="stack-sm">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 500 }}>
                      {kycStatus === 'unverified' ? (
                        <>
                          <AlertCircle size={16} strokeWidth={1.5} className="text-danger" />
                          <span>Unverified account</span>
                        </>
                      ) : (
                        <>
                          <Clock size={16} strokeWidth={1.5} style={{ color: 'var(--warning-color)' }} />
                          <span>Verification pending review</span>
                        </>
                      )}
                    </div>
                    <p className="text-secondary" style={{ maxWidth: '460px', fontSize: '0.875rem' }}>
                      {kycStatus === 'unverified'
                        ? 'Verify your identity to enable withdrawals and deposits above $2,000.00.'
                        : 'Your submitted documents are under review. Reviews usually complete within 1 to 2 business days.'}
                    </p>
                  </div>
                  {kycStatus === 'unverified' && (
                    <button type="button" onClick={() => setKycStatus('pending')} className="btn-primary">
                      <UploadCloud size={16} strokeWidth={1.5} />
                      <span>Upload ID</span>
                    </button>
                  )}
                </div>

                <h3 style={{ fontSize: '0.875rem', fontWeight: 500, marginBottom: '12px' }}>Accepted documents</h3>
                <ul className="stack-sm" style={{ paddingLeft: '18px', color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                  <li>Government-issued national ID, passport, or driver license</li>
                  <li>Utility bill or bank statement issued within the last 3 months</li>
                  <li>Unedited color photographs showing all four document corners</li>
                </ul>
              </div>
            </>
          )}

          {activeTab === 'preferences' && (
            <>
              <div className="card-header">
                <h2 className="card-title">Account preferences</h2>
              </div>
              <div className="card-body stack-lg">
                <div className="stack-md" style={{ maxWidth: '420px' }}>
                  <div>
                    <label htmlFor="pref-currency" className="input-label" style={{ marginBottom: '6px' }}>Default currency</label>
                    <select id="pref-currency" className="select-field">
                      <option>USD ($) — United States Dollar</option>
                      <option>ZiG — Zimbabwe Gold</option>
                      <option>ZAR (R) — South African Rand</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="pref-language" className="input-label" style={{ marginBottom: '6px' }}>Language</label>
                    <select id="pref-language" className="select-field">
                      <option>English</option>
                      <option>Shona</option>
                      <option>Ndebele</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="pref-timezone" className="input-label" style={{ marginBottom: '6px' }}>Timezone</label>
                    <select id="pref-timezone" className="select-field">
                      <option>(UTC+02:00) Harare, Pretoria</option>
                      <option>(UTC+00:00) London</option>
                      <option>(UTC-05:00) Eastern Time</option>
                    </select>
                  </div>
                </div>

                <div className="stack-sm">
                  <h3 style={{ fontSize: '0.875rem', fontWeight: 500, marginBottom: '4px' }}>Notifications</h3>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
                    <input type="checkbox" defaultChecked />
                    <span>Email me when a deposit or withdrawal settles</span>
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
                    <input type="checkbox" />
                    <span>Email me weekly ZSE market summaries</span>
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer' }}>
                    <input type="checkbox" defaultChecked />
                    <span>Send SMS alerts for unrecognized sign-ins</span>
                  </label>
                </div>

                <div>
                  <button type="button" className="btn-primary">Save preferences</button>
                </div>
              </div>
            </>
          )}

          {activeTab === 'security' && (
            <>
              <div className="card-header">
                <h2 className="card-title">Security settings</h2>
              </div>
              <div className="card-body stack-lg">
                <div className="kyc-banner" style={{ marginBottom: 0, alignItems: 'center' }}>
                  <div>
                    <div className="font-medium">Two-factor authentication</div>
                    <div className="text-secondary" style={{ fontSize: '0.8125rem' }}>
                      Require an authenticator code when signing in or withdrawing funds
                    </div>
                  </div>
                  <button type="button" className="btn-outline">Enable 2FA</button>
                </div>

                <div className="stack-md" style={{ maxWidth: '400px' }}>
                  <h3 style={{ fontSize: '0.9375rem', fontWeight: 500 }}>Change password</h3>
                  <input type="password" placeholder="Current password" className="input-field" />
                  <input type="password" placeholder="New password" className="input-field" />
                  <input type="password" placeholder="Confirm new password" className="input-field" />
                  <div>
                    <button type="button" className="btn-primary">Update password</button>
                  </div>
                </div>
              </div>
            </>
          )}

          {activeTab === 'activity' && (
            <>
              <div className="card-header">
                <h2 className="card-title">Login activity</h2>
              </div>
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Device</th>
                      <th>Location</th>
                      <th>IP address</th>
                      <th className="th-right">Session time</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td className="font-medium">Windows PC · Chrome</td>
                      <td className="text-secondary">Harare, ZW</td>
                      <td className="mono text-muted">41.57.112.18</td>
                      <td className="td-right text-success font-medium">Active now</td>
                    </tr>
                    <tr>
                      <td className="font-medium">iPhone · Safari</td>
                      <td className="text-secondary">Harare, ZW</td>
                      <td className="mono text-muted">41.57.112.44</td>
                      <td className="td-right mono text-muted">2026-06-29 16:30</td>
                    </tr>
                    <tr>
                      <td className="font-medium">MacBook Pro · Firefox</td>
                      <td className="text-secondary">Bulawayo, ZW</td>
                      <td className="mono text-muted">197.211.54.9</td>
                      <td className="td-right mono text-muted">2026-06-28 09:15</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Settings;
