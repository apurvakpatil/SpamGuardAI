import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in from localStorage on initial load
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  const login = (email, password) => {
    return new Promise((resolve, reject) => {
      // Simulate API call and validation
      setTimeout(() => {
        const users = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
        const existingUser = users.find(u => u.email === email);

        if (!existingUser) {
          reject(new Error("Account not found"));
          return;
        }

        if (password !== existingUser.password) {
          reject(new Error("Invalid credentials"));
          return;
        }

        const userData = { email: existingUser.email, name: existingUser.name };
        setUser(userData);
        localStorage.setItem('user', JSON.stringify(userData));
        resolve(userData);
      }, 800);
    });
  };

  const signup = (name, email, password) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (!name || !email || password.length < 6) {
          reject(new Error("Invalid details"));
          return;
        }

        const users = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
        const existingUser = users.find(u => u.email === email);

        if (existingUser) {
          reject(new Error("Account already exists"));
          return;
        }

        const newUser = { name, email, password };
        users.push(newUser);
        localStorage.setItem('registeredUsers', JSON.stringify(users));

        resolve(newUser);
      }, 800);
    });
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
