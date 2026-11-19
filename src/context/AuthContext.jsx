import React, { createContext, useContext, useState, useEffect } from 'react';
import { authService } from '../services/authService';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => authService.getCurrentUser());
  const [loading, setLoading] = useState(false);

  // Sincroniza estado de aprovação periodicamente
  useEffect(() => {
    const interval = setInterval(() => {
      if (user) {
        const freshUser = authService.getCurrentUser();
        if (freshUser && (freshUser.status !== user.status || freshUser.tipoPerfil !== user.tipoPerfil)) {
          setUser({ ...freshUser });
        }
      }
    }, 2000);
    return () => clearInterval(interval);
  }, [user]);

  const login = async (whatsapp, senha) => {
    setLoading(true);
    try {
      const logged = await authService.login(whatsapp, senha);
      setUser(logged);
      return logged;
    } finally {
      setLoading(false);
    }
  };

  const register = async (dados) => {
    setLoading(true);
    try {
      const registered = await authService.register(dados);
      setUser(registered);
      return registered;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    authService.logout();
    setUser(null);
  };

  const refreshUser = () => {
    const updated = authService.getCurrentUser();
    setUser(updated ? { ...updated } : null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, refreshUser, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
