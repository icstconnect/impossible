import { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import { initDB } from '../lib/database';
import type { User } from '../lib/database';

interface AuthContextType {
  user: User | null;
  login: (user: User) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    // Synchronously check cookies to prevent route redirection flash on refresh
    const cookies = typeof document !== 'undefined' ? document.cookie.split(';') : [];
    const sessionCookie = cookies.find(c => c.trim().startsWith('eduportal_session='));
    
    if (sessionCookie) {
      try {
        const value = sessionCookie.split('=')[1];
        return JSON.parse(decodeURIComponent(value));
      } catch (e) {
        console.error("Failed to parse session", e);
        return null;
      }
    }
    return null;
  });

  useEffect(() => {
    // Initialize our mock DB when the app starts
    initDB();
  }, []);

  const login = (loggedInUser: User) => {
    setUser(loggedInUser);
    
    // Create a local cookie session for 10 hours
    const expires = new Date();
    expires.setTime(expires.getTime() + (10 * 60 * 60 * 1000));
    const payload = encodeURIComponent(JSON.stringify(loggedInUser));
    document.cookie = `eduportal_session=${payload};expires=${expires.toUTCString()};path=/`;
  };

  const logout = () => {
    setUser(null);
    // Erase the cookie by setting its expiry to the past
    document.cookie = 'eduportal_session=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/';
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// Hook
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
