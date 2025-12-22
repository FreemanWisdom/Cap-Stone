import React, { useContext, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { AuthContext } from "../AuthContext";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useContext(AuthContext);
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setOpen(false);
    navigate("/");
  };

  const isActive = (path) => location.pathname === path ? "nav-link active" : "nav-link";

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        Taskify
      </Link>

      <div className="navbar-nav desktop-only">
        {user ? (
          <>
            <Link to="/dashboard" className={isActive("/dashboard")}>Dashboard</Link>
            <Link to="/categories" className={isActive("/categories")}>Categories</Link>
            <Link to="/profile" className={isActive("/profile")}>Profile</Link>
            <button
              onClick={handleLogout}
              className="btn-danger"
              style={{
                padding: '0.5rem 1rem',
                borderRadius: 'var(--radius-md)',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'all 0.3s ease'
              }}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/" className={isActive("/")}>Login</Link>
            <Link to="/signup" className={isActive("/signup")}>Signup</Link>
          </>
        )}
      </div>

      <div className="mobile-only">
        <button
          className="hamburger"
          onClick={() => setOpen((v) => !v)}
          aria-label="Menu"
          style={{ background: 'transparent', border: 'none', color: 'var(--text-primary)', fontSize: '1.5rem', cursor: 'pointer' }}
        >
          {open ? '✕' : '☰'}
        </button>

        {open && (
          <div className="mobile-menu glass-panel">
            {user ? (
              <>
                <Link to="/dashboard" className="nav-link" onClick={() => setOpen(false)}>Dashboard</Link>
                <Link to="/categories" className="nav-link" onClick={() => setOpen(false)}>Categories</Link>
                <Link to="/profile" className="nav-link" onClick={() => setOpen(false)}>Profile</Link>
                <button
                  onClick={handleLogout}
                  className="btn-danger"
                  style={{ width: '100%', padding: '0.75rem', borderRadius: 'var(--radius-sm)' }}
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/" className="nav-link" onClick={() => setOpen(false)}>Login</Link>
                <Link to="/signup" className="nav-link" onClick={() => setOpen(false)}>Signup</Link>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;

