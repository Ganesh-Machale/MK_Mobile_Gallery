import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import api from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [admin, setAdmin] = useState(null);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const checkAuth = useCallback(async () => {
    try {
      const [adminRes, userRes] = await Promise.allSettled([
        api.get('/api/auth/me'),
        api.get('/api/users/me'),
      ]);

      setAdmin(adminRes.status === 'fulfilled' ? adminRes.value.data.admin || null : null);
      setUser(userRes.status === 'fulfilled' ? userRes.value.data.user || null : null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  const login = async (email, password) => {
    const { data } = await api.post('/api/auth/login', { email, password });
    setAdmin(data.admin);
    return data.admin;
  };

  const logout = async () => {
    try {
      await api.post('/api/auth/logout');
    } finally {
      setAdmin(null);
    }
  };

  const userLogin = async (email, password) => {
    const { data } = await api.post('/api/users/login', { email, password });
    setUser(data.user);
    return data.user;
  };

  const userRegister = async (payload) => {
    const { data } = await api.post('/api/users/register', payload);
    setUser(data.user);
    return data.user;
  };

  const userLogout = async () => {
    try {
      await api.post('/api/users/logout');
    } finally {
      setUser(null);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        admin,
        user,
        loading,
        login,
        logout,
        userLogin,
        userRegister,
        userLogout,
        checkAuth,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}
