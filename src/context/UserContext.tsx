
'use client';

import React, { createContext, useState, useContext, useEffect, ReactNode } from 'react';

export type UserRole = 'Student' | 'Faculty' | 'Admin';

export type UserProfile = {
  name: string;
  id: string; // This can be Student ID, Employee ID, etc.
  email: string;
  avatarUrl: string;
  avatarHint: string;
};

// Mock user data store
const userDatabase: Record<UserRole, UserProfile> = {
  Student: {
    name: 'Muhammad Ahmad',
    id: 'l1f22bsse007',
    email: 'm.ahmad@ucp.edu.pk',
    avatarUrl: 'https://placehold.co/100x100.png',
    avatarHint: 'student portrait',
  },
  Faculty: {
    name: 'Dr. Aisha Khan',
    id: 'EMP-FAC-001',
    email: 'a.khan@ucp.edu.pk',
    avatarUrl: 'https://placehold.co/100x100.png',
    avatarHint: 'woman portrait professional',
  },
  Admin: {
    name: 'Admin User',
    id: 'EMP-ADM-001',
    email: 'admin.user@ucp.edu.pk',
    avatarUrl: 'https://placehold.co/100x100.png',
    avatarHint: 'man portrait suit',
  },
};


interface UserContextType {
  role: UserRole | null;
  user: UserProfile | null;
  setRole: (role: UserRole | null) => void;
  isLoading: boolean;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [role, setRoleState] = useState<UserRole | null>(null);
  const [user, setUser] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    try {
      const storedRole = localStorage.getItem('userRole') as UserRole | null;
      if (storedRole && userDatabase[storedRole]) {
        setRoleState(storedRole);
        setUser(userDatabase[storedRole]);
      }
    } catch (error) {
      console.error('Failed to read from localStorage', error);
    } finally {
        setIsLoading(false);
    }
  }, []);

  const handleSetRole = (newRole: UserRole | null) => {
    setRoleState(newRole);
    if (newRole && userDatabase[newRole]) {
      const newUserProfile = userDatabase[newRole];
      setUser(newUserProfile);
      try {
        localStorage.setItem('userRole', newRole);
      } catch (error) {
         console.error('Failed to write to localStorage', error);
      }
    } else {
      setUser(null);
      try {
        localStorage.removeItem('userRole');
      } catch (error) {
        console.error('Failed to remove from localStorage', error);
      }
    }
  };

  return (
    <UserContext.Provider value={{ role, user, setRole: handleSetRole, isLoading }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};
