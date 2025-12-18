'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { loadUserInfo, type UserInfo } from '@/services/userInfo';

type UserContextType = {
  userInfo: UserInfo | null;
  isLoading: boolean;
  reloadUserInfo: () => Promise<void>;
  clearUserInfo: () => void;
};

const UserContext = createContext<UserContextType | undefined>(undefined);

interface UserProviderProps {
  children: ReactNode;
}

export const UserProvider = ({ children }: UserProviderProps) => {
  const [userInfo, setUserInfo] = useState<UserInfo | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const reloadUserInfo = async () => {
    setIsLoading(true);
    try {
      const info = await loadUserInfo();
      setUserInfo(info);
    } finally {
      setIsLoading(false);
    }
  };

  const clearUserInfo = () => {
    setUserInfo(null);
  };

  useEffect(() => {
    reloadUserInfo();
  }, []);

  return (
    <UserContext.Provider value={{ userInfo, isLoading, reloadUserInfo, clearUserInfo }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUserInfoContext = () => {
  const ctx = useContext(UserContext);
  if (!ctx) {
    throw new Error('useUserInfoContext must be used within UserProvider');
  }
  return ctx;
};
