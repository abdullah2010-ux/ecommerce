import React, { createContext, useContext, useEffect, useState } from 'react';
import { User, Session } from '@supabase/supabase-js';
import { supabase, isSupabaseConfigured, getUserProfile } from '../lib/supabase';

interface AuthContextType {
  user: User | null;
  session: Session | null;
  profile: any | null;
  loading: boolean;
  isAdmin: boolean;
  signOut: () => Promise<void>;
  setCustomUser: (userData: any) => void;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  session: null,
  profile: null,
  loading: true,
  isAdmin: false,
  signOut: async () => {},
  setCustomUser: () => {},
});

const ADMIN_EMAILS = ['abdullahwaqar1208@gmail.com'];

const isUserAdmin = (userData?: any, profileObj?: any): boolean => {
  // Check profile object returned from Supabase profiles table
  if (profileObj) {
    if (typeof profileObj === 'string' && profileObj.toLowerCase() === 'admin') return true;
    if (typeof profileObj === 'object') {
      const pRole = profileObj.role || profileObj.user_role || profileObj.role_name;
      if (typeof pRole === 'string' && pRole.toLowerCase() === 'admin') return true;
      if (profileObj.is_admin === true || profileObj.isAdmin === true) return true;
    }
  }

  // Check user object or email
  if (userData) {
    const email = (typeof userData === 'string' ? userData : userData.email || '').toLowerCase();
    if (email) {
      if (ADMIN_EMAILS.map(e => e.toLowerCase()).includes(email)) return true;
      if (email.includes('admin')) return true;
    }

    if (typeof userData === 'object') {
      const userMeta = userData.user_metadata || {};
      if (userMeta.role === 'admin' || userMeta.is_admin === true || userMeta.isAdmin === true) return true;

      const appMeta = userData.app_metadata || {};
      if (appMeta.role === 'admin' || appMeta.is_admin === true || appMeta.isAdmin === true) return true;
    }
  }

  return false;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    try {
      const stored = localStorage.getItem('dhr_auth_user');
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });
  const [session, setSession] = useState<Session | null>(null);
  const [profile, setProfile] = useState<any | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [isAdmin, setIsAdmin] = useState<boolean>(() => {
    try {
      const stored = localStorage.getItem('dhr_auth_user');
      if (stored) {
        const parsed = JSON.parse(stored);
        return isUserAdmin(parsed, parsed.role);
      }
    } catch {}
    return false;
  });

  const fetchProfile = async (userObj: any) => {
    if (!userObj) return;
    try {
      const userProfile = await getUserProfile(userObj.id, userObj.email);
      setProfile(userProfile);
      const adminStatus = isUserAdmin(userObj, userProfile);
      setIsAdmin(adminStatus);
    } catch (err) {
      console.error('Error fetching user profile:', err);
      const adminStatus = isUserAdmin(userObj);
      setIsAdmin(adminStatus);
    }
  };

  const setCustomUser = (userData: any) => {
    setUser(userData);
    if (userData) {
      try {
        localStorage.setItem('dhr_auth_user', JSON.stringify(userData));
      } catch {}
      const initialAdmin = isUserAdmin(userData);
      setIsAdmin(initialAdmin);
      setProfile({ role: initialAdmin ? 'admin' : 'customer', full_name: userData.user_metadata?.full_name || (initialAdmin ? 'Admin' : 'Customer') });

      // Fetch profiles table in background
      if (userData.id || userData.email) {
        fetchProfile(userData);
      }
    } else {
      localStorage.removeItem('dhr_auth_user');
      setIsAdmin(false);
      setProfile(null);
    }
  };

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      setLoading(false);
      return;
    }

    // Get initial session
    supabase.auth.getSession().then(({ data: { session: initSession } }) => {
      setSession(initSession);
      if (initSession?.user) {
        setUser(initSession.user);
        fetchProfile(initSession.user).finally(() => setLoading(false));
      } else {
        setLoading(false);
      }
    }).catch(() => {
      setLoading(false);
    });

    // Subscribe to auth state changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (_event, newSession) => {
      setSession(newSession);
      if (newSession?.user) {
        setUser(newSession.user);
        await fetchProfile(newSession.user);
      } else {
        setUser(null);
        setProfile(null);
        setIsAdmin(false);
      }
      setLoading(false);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const signOut = async () => {
    if (isSupabaseConfigured && supabase) {
      await supabase.auth.signOut();
    }
    localStorage.removeItem('dhr_auth_user');
    setSession(null);
    setUser(null);
    setProfile(null);
    setIsAdmin(false);
  };

  return (
    <AuthContext.Provider value={{ user, session, profile, loading, isAdmin, signOut, setCustomUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
