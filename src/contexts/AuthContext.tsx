import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, onAuthStateChanged, signOut as fbSignOut } from 'firebase/auth';
import { auth } from '../lib/firebase';

interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  photoURL: string;
  phoneNumber: string;
  role: 'super_admin' | 'tenant_admin' | 'credit_officer' | 'underwriter';
  tenantId: string;
}

interface AuthContextType {
  user: User | null;
  userProfile: UserProfile | null;
  loading: boolean;
  logout: () => Promise<void>;
  setUserProfile: React.Dispatch<React.SetStateAction<UserProfile | null>>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Intercept window.fetch to attach Tenant and Role headers to all backend calls
    const originalFetch = window.fetch;
    window.fetch = async (input: RequestInfo | URL, init?: RequestInit) => {
      const tenantId = sessionStorage.getItem('tenantId') || '';
      const role = sessionStorage.getItem('role') || '';
      const uid = sessionStorage.getItem('uid') || '';

      const newInit = { ...init };
      const headers = { ...(newInit.headers as Record<string, string>) };

      if (tenantId) headers['x-tenant-id'] = tenantId;
      if (role) headers['x-user-role'] = role;
      if (uid) headers['x-user-uid'] = uid;

      newInit.headers = headers;
      return originalFetch(input, newInit);
    };

    return () => {
      window.fetch = originalFetch;
    };
  }, []);

  useEffect(() => {
    if (userProfile) {
      sessionStorage.setItem('tenantId', userProfile.tenantId || '');
      sessionStorage.setItem('role', userProfile.role || 'credit_officer');
      sessionStorage.setItem('uid', userProfile.uid || '');
    } else {
      sessionStorage.removeItem('tenantId');
      sessionStorage.removeItem('role');
      sessionStorage.removeItem('uid');
    }
  }, [userProfile]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);
      if (currentUser) {
        // Sync profile to database
        try {
          const providerInfo = currentUser.providerData[0];
          const res = await fetch('/api/users/sync', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify({
              uid: currentUser.uid,
              email: currentUser.email || '',
              displayName: currentUser.displayName || '',
              photoURL: currentUser.photoURL || '',
              phoneNumber: currentUser.phoneNumber || '',
              providerId: providerInfo?.providerId || 'password',
              // Fetch registration inputs stored temporarily in window
              role: (window as any)._pendingRole || undefined,
              tenantId: (window as any)._pendingTenantId || undefined,
              tenantName: (window as any)._pendingTenantName || undefined
            })
          });

          // Reset registration storage
          (window as any)._pendingRole = null;
          (window as any)._pendingTenantId = null;
          (window as any)._pendingTenantName = null;

          const resJson = await res.json();
          if (resJson.success && resJson.data) {
            setUserProfile(resJson.data);
          } else {
            console.warn('Backend rejected user sync:', resJson.error);
            alert(resJson.error || 'Access denied. You are not registered.');
            await fbSignOut(auth);
            setUser(null);
            setUserProfile(null);
          }
        } catch (err) {
          console.error('Failed to sync user state with MongoDB:', err);
        }
      } else {
        setUserProfile(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const logout = async () => {
    await fbSignOut(auth);
  };

  return (
    <AuthContext.Provider value={{ user, userProfile, loading, logout, setUserProfile }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
