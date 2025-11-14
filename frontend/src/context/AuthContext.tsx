import React, { createContext, useState, useContext, ReactNode } from 'react';

// In a real app, user would have more details
type User = {
  uid: string;
  name: string;
  mobile: string;
};

interface AuthContextType {
  user: User | null;
  login: (mobile: string, pass: string) => Promise<void>;
  signup: (details: any) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  // MOCK: Replace with API calls
  const login = async (mobile: string, pass: string) => {
    console.log('Logging in with', mobile);
    setUser({ uid: '123', name: 'Rajesh Sharma', mobile: mobile });
  };

  const signup = async (details: any) => {
    console.log('Signing up with', details.mobile);
    setUser({ uid: '123', name: details.name, mobile: details.mobile });
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};