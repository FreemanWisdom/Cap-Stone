import React, { useState, useEffect, useContext } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { lightTheme, darkTheme } from "./theme";
import Navbar from "./components/Navbar";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Categories from "./pages/Categories";
import { AuthContext } from "./AuthContext";

function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "light");
  const { user } = useContext(AuthContext);

  useEffect(() => {
    document.body.style.background = theme === "light" ? lightTheme.background : darkTheme.background;
    document.body.style.color = theme === "light" ? lightTheme.text : darkTheme.text;
    document.body.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  return (
    <>
      <Navbar theme={theme} setTheme={setTheme} />

      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        <Route
          path="/dashboard"
          element={user ? <Dashboard theme={theme} /> : <Navigate to="/" />}
        />

        <Route
          path="/profile"
          element={user ? <Profile theme={theme} /> : <Navigate to="/" />}
        />
        <Route
          path="/categories"
          element={user ? <Categories theme={theme} /> : <Navigate to="/" />}
        />
      </Routes>
    </>
  );
}

export default App;
