'use client';

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  type ReactNode,
} from 'react';
import { resolveTenant } from '@qalam/auth';
import { hasModule, type Tier } from '@qalam/utils';
import { createBrowserClient } from '@qalam/auth';
import type { Unit } from '@qalam/database';

interface TenantContextValue {
  lembagaId: string | null;
  lembagaNama: string | null;
  tier: Tier | null;
  units: Unit[];
  loading: boolean;
  hasModuleAccess: (module: string) => boolean;
  refreshTenant: () => Promise<void>;
}

const TenantContext = createContext<TenantContextValue | null>(null);

export function TenantProvider({ children }: { children: ReactNode }) {
  const [lembagaId, setLembagaId] = useState<string | null>(null);
  const [lembagaNama, setLembagaNama] = useState<string | null>(null);
  const [tier, setTier] = useState<Tier | null>(null);
  const [units, setUnits] = useState<Unit[]>([]);
  const [loading, setLoading] = useState(true);
  const supabase = createBrowserClient();

  const fetchTenant = useCallback(async () => {
    setLoading(true);
    try {
      const hostname =
        typeof window !== 'undefined' ? window.location.hostname : '';
      const tenantInfo = await resolveTenant(hostname);

      if (tenantInfo?.lembagaId) {
        setLembagaId(tenantInfo.lembagaId);

        // Fetch lembaga details from DB
        const { data: lembagaData } = await supabase
          .from('lembaga')
          .select('nama, tier')
          .eq('id', tenantInfo.lembagaId)
          .single();

        if (lembagaData) {
          setLembagaNama(lembagaData.nama);
          setTier((lembagaData.tier as Tier) || 'starter');
        }

        // Fetch units
        const { data: unitData } = await supabase
          .from('unit')
          .select('*')
          .eq('lembaga_id', tenantInfo.lembagaId);

        if (unitData) {
          setUnits(unitData as Unit[]);
        }
      } else {
        // Try to get from user's lembaga association
        const {
          data: { session },
        } = await supabase.auth.getSession();
        if (session?.user) {
          const { data: userLembaga } = await supabase
            .from('user_lembaga')
            .select('lembaga_id')
            .eq('user_id', session.user.id)
            .maybeSingle();

          if (userLembaga?.lembaga_id) {
            setLembagaId(userLembaga.lembaga_id);

            const { data: lembagaData } = await supabase
              .from('lembaga')
              .select('nama, tier')
              .eq('id', userLembaga.lembaga_id)
              .single();

            if (lembagaData) {
              setLembagaNama(lembagaData.nama);
              setTier((lembagaData.tier as Tier) || 'starter');
            }

            const { data: unitData } = await supabase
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
      // Tenant resolution failed
    } finally {
      setLoading(false);
    }
  }, [supabase]);

  useEffect(() => {
    fetchTenant();
  }, [fetchTenant]);

  const hasModuleAccess = useCallback(
    (module: string): boolean => {
      if (!tier) return false;
      return hasModule(tier, module);
    },
    [tier],
  );

  return (
    <TenantContext.Provider
      value={{
        lembagaId,
        lembagaNama,
        tier,
        units,
        loading,
        hasModuleAccess,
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
