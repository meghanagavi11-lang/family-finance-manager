import React, { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';

interface User {
  email: string;
  name: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string, name?: string) => Promise<boolean>;
  signup: (email: string, password: string, fullName: string) => Promise<boolean>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for existing user session on mount
    const storedUser = localStorage.getItem('wealthroots_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string, name?: string): Promise<boolean> => {
    setIsLoading(true);

    return new Promise((resolve) => {
      setTimeout(() => {
        if (email && password.length >= 6) {
          // Check if we have a stored name from a previous signup
          const storedUser = localStorage.getItem('wealthroots_user');
          const existingName = storedUser ? JSON.parse(storedUser).name : null;
          const userData: User = {
            email,
            name: name || existingName || email.split('@')[0],
          };
          setUser(userData);
          localStorage.setItem('wealthroots_user', JSON.stringify(userData));
          setIsLoading(false);
          resolve(true);
        } else {
          setIsLoading(false);
          resolve(false);
        }
      }, 800);
    });
  };

  const signup = async (email: string, password: string, fullName: string): Promise<boolean> => {
    setIsLoading(true);

    return new Promise((resolve) => {
      setTimeout(() => {
        if (email && password.length >= 6 && fullName.trim()) {
          const userData: User = { email, name: fullName.trim() };
          setUser(userData);
          localStorage.setItem('wealthroots_user', JSON.stringify(userData));
          setIsLoading(false);
          resolve(true);
        } else {
          setIsLoading(false);
          resolve(false);
        }
      }, 800);
    });
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('wealthroots_user');
  };

  const value = {
    user,
    login,
    signup,
    logout,
    isLoading,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
