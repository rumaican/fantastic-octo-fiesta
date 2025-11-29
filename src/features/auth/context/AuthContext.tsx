import React, { createContext, useContext, useEffect, useState } from 'react';
import { User, Session, AuthError } from '@supabase/supabase-js';
import { supabase } from '../../../lib/supabase/client';
import { useToast } from '../../../shared/hooks/useToast';

// Check if Supabase is available
const isSupabaseAvailable = supabase !== null;

interface AuthContextType {
  user: User | null;
  session: Session | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<{ error: AuthError | null }>;
  signUp: (email: string, password: string, fullName?: string) => Promise<{ error: AuthError | null }>;
  signOut: () => Promise<void>;
  resetPassword: (email: string) => Promise<{ error: AuthError | null }>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    if (!isSupabaseAvailable) {
      setLoading(false);
      return;
    }

    // Get initial session
    supabase!.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
      setLoading(false);
    });

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase!.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setUser(session?.user ?? null);
      setLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const signIn = async (email: string, password: string) => {
    if (!isSupabaseAvailable) {
      return { error: { message: 'Supabase not configured' } as AuthError };
    }

    const { error } = await supabase!.auth.signInWithPassword({
      email,
      password,
    });
    
    if (error) {
      toast.toast.error(error.message);
    } else {
      toast.toast.success('Zalogowano pomyślnie!');
    }
    
    return { error };
  };

  const signUp = async (email: string, password: string, fullName?: string) => {
    if (!isSupabaseAvailable) {
      return { error: { message: 'Supabase not configured' } as AuthError };
    }

    const { error } = await supabase!.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
        },
      },
    });
    
    if (error) {
      toast.toast.error(error.message);
    } else {
      toast.toast.success('Konto utworzone! Sprawdź email w celu weryfikacji.');
    }
    
    return { error };
  };

  const signOut = async () => {
    if (!isSupabaseAvailable) return;
    const { error } = await supabase!.auth.signOut();
    if (error) {
      toast.toast.error(error.message);
    } else {
      toast.toast.success('Wylogowano pomyślnie!');
    }
  };

  const resetPassword = async (email: string) => {
    if (!isSupabaseAvailable) {
      return { error: { message: 'Supabase not configured' } as AuthError };
    }

    const { error } = await supabase!.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`,
    });
    
    if (error) {
      toast.toast.error(error.message);
    } else {
      toast.toast.success('Link do resetowania hasła wysłany na email!');
    }
    
    return { error };
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        session,
        loading,
        signIn,
        signUp,
        signOut,
        resetPassword,
      }}
    >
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

