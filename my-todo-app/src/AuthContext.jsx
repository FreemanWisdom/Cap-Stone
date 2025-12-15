import { createContext, useState, useEffect } from "react";

export const AuthContext = createContext(null);

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("user_v1"));
    } catch {
      return null;
    }
  });

  const login = (email, password) => {
    const users = JSON.parse(localStorage.getItem("users_v1") || "{}");

    if (users[email] && users[email].password === password) {
      setUser({ email, name: users[email].name });
      return true;
    }
    return false;
  };

  const signup = (name, email, password) => {
    const users = JSON.parse(localStorage.getItem("users_v1") || "{}");
    if (users[email]) return false;

    users[email] = { name, password };
    localStorage.setItem("users_v1", JSON.stringify(users));
    setUser({ email, name });
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user_v1");
  };

  useEffect(() => {
    localStorage.setItem("user_v1", JSON.stringify(user));
  }, [user]);

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
