import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loadingConfig, setLoadingConfig] = useState(true);

  useEffect(() => {
    // Attempt to load user from local storage
    const storedUser = localStorage.getItem('stadiumflow_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoadingConfig(false);
  }, []);

  const login = (userData) => {
    setUser(userData);
    localStorage.setItem('stadiumflow_user', JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('stadiumflow_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loadingConfig }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
