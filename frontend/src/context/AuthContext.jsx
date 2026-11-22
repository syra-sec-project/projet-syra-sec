import { createContext, useContext, useEffect, useState } from 'react';
import axiosClient from '../api/axiosClient';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const verifySession = async () => {
      const token = localStorage.getItem('syra_token');
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const { data } = await axiosClient.get('/auth/me');
        setUser(data);
      } catch {
        localStorage.removeItem('syra_token');
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    verifySession();

    const handleUnauthorized = () => {
      setUser(null);
    };

    window.addEventListener('syra:unauthorized', handleUnauthorized);
    return () => window.removeEventListener('syra:unauthorized', handleUnauthorized);
  }, []);

  const login = async (username, password) => {
    const { data } = await axiosClient.post('/auth/login', { username, password });
    localStorage.setItem('syra_token', data.access_token);
    setUser(data.user);
    return data.user;
  };

  const register = async (username, password) => {
    const { data } = await axiosClient.post('/auth/register', { username, password });
    return data;
  };

  const logout = () => {
    localStorage.removeItem('syra_token');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth doit être utilisé à l’intérieur de AuthProvider');
  }
  return context;
}