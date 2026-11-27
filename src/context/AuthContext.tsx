import React, { createContext, useContext, useState, useEffect } from 'react';
import { Profile, UserRole } from '../types/database';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

interface AuthContextType {
  user: Profile | null;
  isLoading: boolean;
  isAdmin: boolean;
  signIn: (email: string, password?: string) => Promise<{ success: boolean; error?: string }>;
  signUp: (email: string, password: string, fullName: string, phone: string) => Promise<{ success: boolean; error?: string }>;
  signOut: () => Promise<void>;
  updateProfile: (data: Partial<Profile>) => Promise<{ success: boolean; error?: string }>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const AUTH_USER_KEY = 'zinat_luxe_current_user';

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<Profile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check saved session
    const loadSession = async () => {
      if (isSupabaseConfigured && supabase) {
        try {
          const { data: { session } } = await supabase.auth.getSession();
          if (session?.user) {
            const { data: profile } = await supabase
              .from('profiles')
              .select('*')
              .eq('id', session.user.id)
              .single();

            if (profile) {
              setUser(profile);
              setIsLoading(false);
              return;
            }
          }
        } catch (err) {
          console.error('Supabase session load error:', err);
        }
      }

      // Fallback local storage
      const saved = localStorage.getItem(AUTH_USER_KEY);
      if (saved) {
        try {
          setUser(JSON.parse(saved));
        } catch {
          setUser(null);
        }
      }
      setIsLoading(false);
    };

    loadSession();
  }, []);

  const signIn = async (email: string, password?: string): Promise<{ success: boolean; error?: string }> => {
    setIsLoading(true);
    const cleanEmail = email.trim().toLowerCase();

    // 1. Try Supabase Auth if active
    if (isSupabaseConfigured && supabase && password) {
      try {
        const { data, error } = await supabase.auth.signInWithPassword({
          email: cleanEmail,
          password
        });
        if (error) {
          setIsLoading(false);
          return { success: false, error: error.message };
        }
        if (data.user) {
          const { data: profile } = await supabase
            .from('profiles')
            .select('*')
            .eq('id', data.user.id)
            .single();

          if (profile) {
            setUser(profile);
            localStorage.setItem(AUTH_USER_KEY, JSON.stringify(profile));
            setIsLoading(false);
            return { success: true };
          }
        }
      } catch (err: any) {
        console.warn('Supabase sign in failed, trying local fallback:', err);
      }
    }

    // 2. Local Fallback & Demo Accounts
    // Predefined Admin
    if (cleanEmail === 'admin@zinatluxe.com') {
      const adminProfile: Profile = {
        id: 'usr-admin-001',
        email: 'admin@zinatluxe.com',
        full_name: 'Zinat Luxe Director',
        phone: '09129129572',
        role: 'admin',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      };
      setUser(adminProfile);
      localStorage.setItem(AUTH_USER_KEY, JSON.stringify(adminProfile));
      setIsLoading(false);
      return { success: true };
    }

    // Regular Customer
    const customerProfile: Profile = {
      id: `usr-${cleanEmail.replace(/[^a-z0-9]/g, '')}`,
      email: cleanEmail,
      full_name: cleanEmail.includes('amina') ? 'Amina Al-Hassan' : cleanEmail.split('@')[0].toUpperCase(),
      phone: '08031234567',
      role: 'customer',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    setUser(customerProfile);
    localStorage.setItem(AUTH_USER_KEY, JSON.stringify(customerProfile));
    setIsLoading(false);
    return { success: true };
  };

  const signUp = async (
    email: string, 
    password: string, 
    fullName: string, 
    phone: string
  ): Promise<{ success: boolean; error?: string }> => {
    setIsLoading(true);
    const cleanEmail = email.trim().toLowerCase();

    if (isSupabaseConfigured && supabase) {
      try {
        const { data, error } = await supabase.auth.signUp({
          email: cleanEmail,
          password,
          options: {
            data: { full_name: fullName, phone }
          }
        });
        if (error) {
          setIsLoading(false);
          return { success: false, error: error.message };
        }
        if (data.user) {
          const newProfile: Profile = {
            id: data.user.id,
            email: cleanEmail,
            full_name: fullName,
            phone,
            role: 'customer',
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
          };
          setUser(newProfile);
          localStorage.setItem(AUTH_USER_KEY, JSON.stringify(newProfile));
          setIsLoading(false);
          return { success: true };
        }
      } catch (err: any) {
        console.warn('Supabase sign up failed, using local registration:', err);
      }
    }

    const newProfile: Profile = {
      id: `usr-${Date.now()}`,
      email: cleanEmail,
      full_name: fullName,
      phone,
      role: cleanEmail.includes('admin') ? 'admin' : 'customer',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    setUser(newProfile);
    localStorage.setItem(AUTH_USER_KEY, JSON.stringify(newProfile));
    setIsLoading(false);
    return { success: true };
  };

  const signOut = async () => {
    if (isSupabaseConfigured && supabase) {
      try {
        await supabase.auth.signOut();
      } catch (e) {
        console.error('Sign out error:', e);
      }
    }
    setUser(null);
    localStorage.removeItem(AUTH_USER_KEY);
  };

  const updateProfile = async (data: Partial<Profile>): Promise<{ success: boolean; error?: string }> => {
    if (!user) return { success: false, error: 'No active session' };

    const updated: Profile = {
      ...user,
      ...data,
      updated_at: new Date().toISOString()
    };

    if (isSupabaseConfigured && supabase) {
      try {
        await supabase.from('profiles').update(data).eq('id', user.id);
      } catch (e) {
        console.warn('Supabase profile update fallback to local:', e);
      }
    }

    setUser(updated);
    localStorage.setItem(AUTH_USER_KEY, JSON.stringify(updated));
    return { success: true };
  };

  const isAdmin = user?.role === 'admin' || user?.role === 'superadmin';

  return (
    <AuthContext.Provider value={{
      user,
      isLoading,
      isAdmin,
      signIn,
      signUp,
      signOut,
      updateProfile
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
