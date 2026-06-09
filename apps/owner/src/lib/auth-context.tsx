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
import type { Session, User } from '@supabase/supabase-js';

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
  isOwner: boolean;
  login: (email: string, password: string) => Promise<{ error?: string }>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [isOwner, setIsOwner] = useState(false);
  const router = useRouter();

  const checkOwnerRole = useCallback(
    async (userId: string) => {
      const supabase = getClient();
      if (!supabase) return false;
      const { data, error } = await supabase
        .from('user_lembaga')
        .select('role')
        .eq('user_id', userId)
        .eq('role', 'owner')
        .maybeSingle();

      if (error) {
        console.error('Gagal memeriksa role owner:', error);
        return false;
      }

      return data?.role === 'owner';
    },
    []
  );

  useEffect(() => {
    // Dev mode bypass — skip Supabase auth (check FIRST, before any supabase)
    if (typeof window !== 'undefined') {
      const devMode = localStorage.getItem('dev_mode');
      if (devMode === 'true') {
        const mockUser = {
          id: 'dev-owner',
          email: 'super@qalam.id',
          user_metadata: { nama: 'Super Admin', role: 'owner' },
        } as unknown as User;
        setUser(mockUser);
        setSession({ user: mockUser, expires_at: Date.now() + 86400 } as unknown as Session);
        setIsOwner(true);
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
      setLoading(true);

      const {
        data: { session: currentSession },
      } = await supabase.auth.getSession();

      if (currentSession?.user) {
        const owner = await checkOwnerRole(currentSession.user.id);
        if (owner) {
          setSession(currentSession);
          setUser(currentSession.user);
          setIsOwner(true);
        } else {
          await supabase.auth.signOut();
          setSession(null);
          setUser(null);
          setIsOwner(false);
        }
      }

      setLoading(false);
    };

    init();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (_event, currentSession) => {
      if (currentSession?.user) {
        const owner = await checkOwnerRole(currentSession.user.id);
        if (owner) {
          setSession(currentSession);
          setUser(currentSession.user);
          setIsOwner(true);
        } else {
          await supabase.auth.signOut();
          setSession(null);
          setUser(null);
          setIsOwner(false);
        }
      } else {
        setSession(null);
        setUser(null);
        setIsOwner(false);
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, [checkOwnerRole]);

  const login = useCallback(
    async (email: string, password: string): Promise<{ error?: string }> => {
      const supabase = getClient();
      if (!supabase) return { error: 'Supabase tidak dikonfigurasi.' };

      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        return { error: error.message };
      }

      if (!data.user) {
        return { error: 'Gagal mendapatkan data pengguna.' };
      }

      const owner = await checkOwnerRole(data.user.id);

      if (!owner) {
        await supabase.auth.signOut();
        return {
          error:
            'Akses ditolak. Akun ini tidak memiliki izin sebagai owner platform.',
        };
      }

      setSession(data.session);
      setUser(data.user);
      setIsOwner(true);
      router.push('/dashboard');
      return {};
    },
    [checkOwnerRole, router]
  );

  const logout = useCallback(async () => {
    localStorage.removeItem('dev_mode');
    const supabase = getClient();
    if (supabase) {
      await supabase.auth.signOut();
    }
    setSession(null);
    setUser(null);
    setIsOwner(false);
    router.push('/login');
  }, [router]);

  return (
    <AuthContext.Provider
      value={{ user, session, loading, isOwner, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth harus digunakan di dalam <AuthProvider>');
  }
  return context;
}
