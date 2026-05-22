import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    try {
      const stored = await AsyncStorage.getItem('@snapeats_user');
      if (stored) setUser(JSON.parse(stored));
    } catch (e) {
      console.log('Failed to load user', e);
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    const userData = {
      id: 'u1',
      name: 'Rahul Sharma',
      email: email || 'rahul@example.com',
      phone: '+91 98765 43210',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&q=80&auto=format&fit=crop',
      credits: 240,
    };
    setUser(userData);
    await AsyncStorage.setItem('@snapeats_user', JSON.stringify(userData));
    return userData;
  };

  const logout = async () => {
    setUser(null);
    await AsyncStorage.removeItem('@snapeats_user');
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
