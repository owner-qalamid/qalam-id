'use client';

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  type ReactNode,
} from 'react';
import { resolveTenant, createBrowserClient } from '@qalam/auth';

interface Unit {
  id: string;
  lembagaId: string;
  nama: string;
  type: string;
  config?: Record<string, unknown>;
}

interface TenantContextValue {
  lembagaId: string | null;
  lembagaNama: string | null;
  tier: string | null;
  units: Unit[];
  loading: boolean;
  refreshTenant: () => Promise<void>;
}

const TenantContext = createContext<TenantContextValue | null>(null);

export function TenantProvider({ children }: { children: ReactNode }) {
  const [lembagaId, setLembagaId] = useState<string | null>(null);
  const [lembagaNama, setLembagaNama] = useState<string | null>(null);
  const [tier, setTier] = useState<string | null>(null);
  const [units, setUnits] = useState<Unit[]>([]);
  const [loading, setLoading] = useState(true);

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

  const fetchTenant = useCallback(async () => {
    setLoading(true);
    try {
      const hostname =
        typeof window !== 'undefined' ? window.location.hostname : '';
      const tenantInfo = await resolveTenant(hostname);

      if (tenantInfo?.lembagaId) {
        setLembagaId(tenantInfo.lembagaId);

        const client = getClient();
        if (!client) { setLoading(false); return; }

        const { data: lembagaData } = await client
          .from('lembaga')
          .select('nama, tier')
          .eq('id', tenantInfo.lembagaId)
          .single();

        if (lembagaData) {
          setLembagaNama(lembagaData.nama);
          setTier((lembagaData.tier as string) || 'starter');
        }

        const { data: unitData } = await client
          .from('unit')
          .select('*')
          .eq('lembaga_id', tenantInfo.lembagaId);

        if (unitData) {
          setUnits(unitData as Unit[]);
        }
      } else {
        // Fallback: try from user's lembaga association
        const client = getClient();
        if (!client) { setLoading(false); return; }
        const {
          data: { session },
        } = await client.auth.getSession();
        if (session?.user) {
          const { data: userLembaga } = await client
            .from('user_lembaga')
            .select('lembaga_id')
            .eq('user_id', session.user.id)
            .maybeSingle();

          if (userLembaga?.lembaga_id) {
            setLembagaId(userLembaga.lembaga_id);

            const { data: lembagaData } = await client
              .from('lembaga')
              .select('nama, tier')
              .eq('id', userLembaga.lembaga_id)
              .single();

            if (lembagaData) {
              setLembagaNama(lembagaData.nama);
              setTier((lembagaData.tier as string) || 'starter');
            }

            const { data: unitData } = await client
              .from('unit')
              .select('*')
              .eq('lembaga_id', userLembaga.lembaga_id);

            if (unitData) {
              setUnits(unitData as Unit[]);
            }
          }
        }
      }
    } catch {
      // Tenant resolution failed — silently handle
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTenant();
  }, [fetchTenant]);

  return (
    <TenantContext.Provider
      value={{
        lembagaId,
        lembagaNama,
        tier,
        units,
        loading,
        refreshTenant: fetchTenant,
      }}
    >
      {children}
    </TenantContext.Provider>
  );
}

export function useTenant(): TenantContextValue {
  const ctx = useContext(TenantContext);
  if (!ctx) {
    throw new Error('useTenant must be used within a TenantProvider');
  }
  return ctx;
}
