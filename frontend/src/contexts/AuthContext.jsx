import React, { createContext, useState, useEffect, useMemo } from 'react';
import api from '../services/api'; // Assuming api service will be created

const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for a token in localStorage to keep user logged in on refresh
    const token = localStorage.getItem('authToken');
    if (token) {
      // Here you would typically validate the token with the backend
      // For now, we'll just assume it's a valid user for demo purposes
      // In a real app: fetch user profile from backend using the token
      setUser({ username: 'admin' }); // Placeholder
    }
    setLoading(false);
  }, []);

  const login = async (username, password) => {
    try {
      // const response = await api.post('/auth/login', { username, password });
      // const { token, user } = response.data;
      
      // --- Placeholder Logic ---
      if (username === 'admin' && password === 'password') {
        const token = 'fake-jwt-token'; // Replace with actual token from backend
        localStorage.setItem('authToken', token);
        // api.defaults.headers.Authorization = `Bearer ${token}`; // Set auth header for future requests
        setUser({ username: 'admin' });
        return true;
      }
      throw new Error('Invalid credentials');
      // --- End Placeholder ---

    } catch (error) {
      console.error("Login failed", error);
      // Handle login error (e.g., show notification)
      return false;
    }
  };

  const logout = () => {
    localStorage.removeItem('authToken');
    // delete api.defaults.headers.Authorization;
    setUser(null);
  };

  const value = useMemo(() => ({
    isAuthenticated: !!user,
    user,
    login,
    logout,
    loading,
  }), [user, loading]);

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

const useAuth = () => {
  const context = React.useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

export { AuthProvider, useAuth, AuthContext };
