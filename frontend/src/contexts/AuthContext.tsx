import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { api, LoginResponse } from '@/lib/api';

type UserRole = 'PATIENT' | 'DOCTOR' | 'ADMIN';

interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string, isAdmin?: boolean) => Promise<void>;
  logout: () => void;
  getRedirectPath: (role: UserRole) => string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Initialize auth state from localStorage on mount
  useEffect(() => {
    const storedToken = localStorage.getItem('auth_token');
    const storedUser = localStorage.getItem('auth_user');
    
    if (storedToken && storedUser) {
      try {
        setToken(storedToken);
        setUser(JSON.parse(storedUser));
      } catch {
        // Clear invalid data
        localStorage.removeItem('auth_token');
        localStorage.removeItem('auth_user');
      }
    }
    setIsLoading(false);
  }, []);

  const getRedirectPath = (role: UserRole): string => {
    switch (role) {
      case 'PATIENT':
        return '/user_app';
      case 'DOCTOR':
        return '/doctor';
      case 'ADMIN':
        return '/admin';
      default:
        return '/';
    }
  };

  const login = async (email: string, password: string, isAdmin: boolean = false): Promise<void> => {
    let response: LoginResponse;
    
    if (isAdmin) {
      response = await api.adminLogin({ email, password });
    } else {
      response = await api.userLogin({ email, password });
    }

    const userData: User = {
      ...response.user,
      role: response.role as UserRole,
    };

    // Store in localStorage
    localStorage.setItem('auth_token', response.token);
    localStorage.setItem('auth_user', JSON.stringify(userData));

    // Update state
    setToken(response.token);
    setUser(userData);
  };

  const logout = (): void => {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('auth_user');
    setToken(null);
    setUser(null);
  };

  const value: AuthContextType = {
    user,
    token,
    isAuthenticated: !!token && !!user,
    isLoading,
    login,
    logout,
    getRedirectPath,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
