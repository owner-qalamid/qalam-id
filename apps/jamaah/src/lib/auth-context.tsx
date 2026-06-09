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

interface AuthContextValue {
  user: User | null;
  session: Session | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<{ error: string | null }>;
  logout: () => Promise<void>;
  register: (
    email: string,
    password: string,
    nama: string,
  ) => Promise<{ error: string | null }>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  // Safe supabase client — gracefully handles missing/placeholder env vars
  function getClient() {
    try {
      const url = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
      if (!url || url.includes('placeholder')) return null;
      return createBrowserClient();
    } catch {
      return null;
    }
  }

  useEffect(() => {
    const init = async () => {
      // Dev mode bypass — skip Supabase auth
      if (typeof window !== 'undefined') {
        const devMode = localStorage.getItem('dev_mode');
        if (devMode === 'true') {
          const mockUser = {
            id: 'dev-ortu',
            email: 'ortu@test.id',
            user_metadata: { nama: 'Ustadzah Siti', role: 'ortu' },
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

      try {
        const client = getClient();
        if (!client) {
          // No real Supabase — treat as unauthenticated (dev mode already handled above)
          setUser(null);
          setSession(null);
          setLoading(false);
          return;
        }
        const {
          data: { session: currentSession },
        } = await client.auth.getSession();
        setSession(currentSession);
        setUser(currentSession?.user ?? null);
      } catch {
        // Not authenticated
      } finally {
        setLoading(false);
      }
    };

    init();

    const client = getClient();
    if (client) {
      const {
        data: { subscription },
      } = client.auth.onAuthStateChange((_event, newSession) => {
        setSession(newSession);
        setUser(newSession?.user ?? null);
      });
      return () => { subscription.unsubscribe(); };
    }
    return undefined;
  }, []);

  const login = useCallback(
    async (email: string, password: string) => {
      const client = getClient();
      if (!client) {
        return { error: 'Supabase belum dikonfigurasi. Gunakan Preview Dashboard.' };
      }
      const { error } = await client.auth.signInWithPassword({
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
    const client = getClient();
    if (client) await client.auth.signOut();
    setUser(null);
    setSession(null);
    router.push('/login');
  }, [router]);

  const register = useCallback(
    async (email: string, password: string, nama: string) => {
      const client = getClient();
      if (!client) {
        return { error: 'Supabase belum dikonfigurasi.' };
      }
      const { error } = await client.auth.signUp({
        email,
        password,
        options: {
          data: {
            nama,
            role: 'ortu',
          },
        },
      });
      if (error) return { error: error.message };

      // Update nama in public.user table
      if (client && session?.user?.id) {
        await client.from('user').upsert({
          id: session.user.id,
          email,
          nama,
          role: 'ortu',
        });
      }

      router.push('/dashboard');
      return { error: null };
    },
    [router, session],
  );

  return (
    <AuthContext.Provider
      value={{ user, session, loading, login, logout, register }}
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
