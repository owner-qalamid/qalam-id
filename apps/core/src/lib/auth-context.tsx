'use client';

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  type ReactNode,
} from 'react';
import { useRouter } from 'next/navigation';
import { createBrowserClient } from '@qalam/auth';
import type { User, Session } from '@supabase/supabase-js';

/** Safe wrapper — returns null instead of crashing on placeholder/missing Supabase URL */
function getClient() {
  try {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
    if (!url || url.includes('placeholder')) return null;
    return createBrowserClient();
  } catch {
    return null;
  }
}

interface AuthContextValue {
  user: User | null;
  session: Session | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<{
    error: string | null;
  }>;
  logout: () => Promise<void>;
  refresh: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  // Fetch session on mount
  useEffect(() => {
    // Dev mode bypass — skip Supabase auth (check FIRST, before any supabase)
    if (typeof window !== 'undefined') {
      const devMode = localStorage.getItem('dev_mode');
      if (devMode === 'true') {
        const mockUser = {
          id: 'dev-admin',
          email: 'admin@test.id',
          user_metadata: { nama: 'Admin Lembaga', role: 'admin_lembaga' },
        } as unknown as User;
        const mockSession = {
          user: mockUser,
          expires_at: Date.now() + 86400,
        } as unknown as Session;
        setUser(mockUser);
        setSession(mockSession);
        setLoading(false);
        return;
      }
    }

    const supabase = getClient();
    if (!supabase) {
      setLoading(false);
      return;
    }

    const init = async () => {
      try {
        const {
          data: { session: currentSession },
        } = await supabase.auth.getSession();
        setSession(currentSession);
        setUser(currentSession?.user ?? null);
      } catch {
        // Session fetch failed — user is not authenticated
      } finally {
        setLoading(false);
      }
    };

    init();

    // Listen for auth state changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, newSession) => {
      setSession(newSession);
      setUser(newSession?.user ?? null);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const login = useCallback(
    async (email: string, password: string) => {
      const supabase = getClient();
      if (!supabase) return { error: 'Supabase tidak dikonfigurasi.' };
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (error) return { error: error.message };
      router.push('/dashboard');
      return { error: null };
    },
    [router],
  );

  const logout = useCallback(async () => {
    localStorage.removeItem('dev_mode');
    const supabase = getClient();
    if (supabase) {
      await supabase.auth.signOut();
    }
    setUser(null);
    setSession(null);
    router.push('/login');
  }, [router]);

  const refresh = useCallback(async () => {
    const supabase = getClient();
    if (!supabase) return;
    const {
      data: { session: refreshedSession },
    } = await supabase.auth.refreshSession();
    setSession(refreshedSession);
    setUser(refreshedSession?.user ?? null);
  }, []);

  return (
    <AuthContext.Provider
      value={{ user, session, loading, login, logout, refresh }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}
