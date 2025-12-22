import React, { useContext } from "react";
import { AuthContext } from "../AuthContext";
import { useTheme } from "../ThemeContext";
import { useNavigate } from "react-router-dom";

function Profile() {
  const { user, logout } = useContext(AuthContext);
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  }

  // Get initials for avatar
  const initials = user?.name
    ? user.name.split(' ').map(n => n[0]).join('').toUpperCase()
    : 'U';

  return (
    <div className="dashboard animate-slide-up">
      <div className="profile-container">
        <div className="glass-card profile-card-inner">
          {/* Header */}
          <div className="profile-header">
            <div className="profile-avatar">
              {initials}
            </div>
            <div>
              <h2 className="text-gradient" style={{ fontSize: '2rem', marginBottom: '0.25rem' }}>{user?.name || 'User'}</h2>
              <p style={{ color: 'var(--text-secondary)' }}>{user?.email || 'N/A'}</p>
            </div>
          </div>

          {/* Stats Grid (Mock Data) */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
            <div style={{ background: 'var(--bg-input)', padding: '1rem', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
              <div className="text-gradient" style={{ fontSize: '1.5rem', fontWeight: '700' }}>12</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Active Tasks</div>
            </div>
            <div style={{ background: 'var(--bg-input)', padding: '1rem', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
              <div className="text-gradient" style={{ fontSize: '1.5rem', fontWeight: '700' }}>48</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Completed</div>
            </div>
          </div>

          {/* Settings Section */}
          <div className="settings-section">
            <h4>Appearance</h4>
            <div className="setting-row">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ fontSize: '1.2rem' }}>{theme === 'dark' ? '🌙' : '☀️'}</span>
                <span style={{ fontWeight: '500' }}>Dark Mode</span>
              </div>

              <label className="switch">
                <input
                  type="checkbox"
                  checked={theme === 'dark'}
                  onChange={toggleTheme}
                />
                <span className="slider"></span>
              </label>
            </div>
          </div>

          <div className="settings-section">
            <h4>Account Actions</h4>
            <button
              onClick={handleLogout}
              className="btn-danger"
              style={{
                width: '100%',
                padding: '1rem',
                borderRadius: 'var(--radius-md)',
                fontWeight: '600',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem'
              }}
            >
              <span>Logout</span>
              <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Profile;
