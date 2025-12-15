import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";
import { AuthContext } from "../AuthContext";

function Navbar({ theme, setTheme }) {
  const navigate = useNavigate();
  const { user, logout } = useContext(AuthContext);
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="navbar">
      <h2 style={{ fontWeight: "bold" }}>Taskify</h2>

      <div className="navbar-nav desktop-only">
        {user ? (
          <>
            <Link to="/dashboard">Dashboard</Link>
            <Link to="/categories">Categories</Link>
            <Link to="/profile">Profile</Link>
            <button
              onClick={handleLogout}
              style={{
                background: "crimson",
                padding: "6px 10px",
                borderRadius: "6px",
                fontSize: "14px",
              }}
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/">Login</Link>
            <Link to="/signup">Signup</Link>
          </>
        )}

        <ThemeToggle theme={theme} setTheme={setTheme} />
      </div>

      <div className="mobile-only">
        <button className="hamburger" onClick={() => setOpen((v) => !v)} aria-label="Menu">
          ☰
        </button>
        {open && (
          <div className="mobile-menu">
            {user ? (
              <>
                <Link to="/dashboard" onClick={() => setOpen(false)}>Dashboard</Link>
                <Link to="/categories" onClick={() => setOpen(false)}>Categories</Link>
                <Link to="/profile" onClick={() => setOpen(false)}>Profile</Link>
                <button onClick={() => { handleLogout(); setOpen(false); }} style={{ background: 'crimson' }}>Logout</button>
              </>
            ) : (
              <>
                <Link to="/" onClick={() => setOpen(false)}>Login</Link>
                <Link to="/signup" onClick={() => setOpen(false)}>Signup</Link>
              </>
            )}

            <ThemeToggle theme={theme} setTheme={setTheme} />
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
