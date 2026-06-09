'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import type {
  LembagaFilter,
  LembagaListResult,
  LembagaDetail,
  LembagaStats,
  CreateLembagaPayload,
  UpdateLembagaPayload,
  CreateUnitPayload,
  UpdateUnitPayload,
  Unit,
} from '../data/lembaga.types';

// -------------------------------------------------------------------------
// Helper fetchers
// -------------------------------------------------------------------------
async function fetchJson<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body?.error || `Gagal: ${res.status} ${res.statusText}`);
  }
  return res.json();
}

// -------------------------------------------------------------------------
// Query key factory
// -------------------------------------------------------------------------
export const lembagaKeys = {
  all: ['lembaga'] as const,
  list: (filter?: LembagaFilter) => ['lembaga', 'list', filter] as const,
  detail: (id: string) => ['lembaga', 'detail', id] as const,
  stats: () => ['lembaga', 'stats'] as const,
  units: (lembagaId: string) => ['lembaga', 'units', lembagaId] as const,
};

// -------------------------------------------------------------------------
// Queries
// -------------------------------------------------------------------------

/** Daftar lembaga — paginated + search */
export function useLembagaList(filter?: LembagaFilter) {
  const params = new URLSearchParams();
  if (filter?.search) params.set('search', filter.search);
  if (filter?.tier) params.set('tier', filter.tier);
  if (filter?.page) params.set('page', String(filter.page));
  if (filter?.limit) params.set('limit', String(filter.limit));
  if (filter?.sortBy) params.set('sortBy', filter.sortBy);
  if (filter?.sortDir) params.set('sortDir', filter.sortDir);

  return useQuery<LembagaListResult>({
    queryKey: lembagaKeys.list(filter),
    queryFn: () => fetchJson(`/api/lembaga?${params.toString()}`),
  });
}

/** Detail lembaga by ID */
export function useLembagaById(id: string) {
  return useQuery<LembagaDetail | null>({
    queryKey: lembagaKeys.detail(id),
    queryFn: () => fetchJson(`/api/lembaga/${id}`),
    enabled: !!id,
  });
}

/** Statistik lembaga */
export function useLembagaStats() {
  return useQuery<LembagaStats>({
    queryKey: lembagaKeys.stats(),
    queryFn: () => fetchJson('/api/lembaga/stats'),
  });
}

/** Daftar unit per lembaga */
export function useUnits(lembagaId: string) {
  return useQuery<Unit[]>({
    queryKey: lembagaKeys.units(lembagaId),
    queryFn: () => fetchJson(`/api/lembaga/${lembagaId}/unit`),
    enabled: !!lembagaId,
  });
}

// -------------------------------------------------------------------------
// Mutations
// -------------------------------------------------------------------------

/** Buat lembaga baru */
export function useCreateLembaga() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateLembagaPayload) =>
      fetchJson('/api/lembaga', {
        method: 'POST',
        body: JSON.stringify(data),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: lembagaKeys.all });
    },
  });
}

/** Update lembaga */
export function useUpdateLembaga(id: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: UpdateLembagaPayload) =>
      fetchJson(`/api/lembaga/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: lembagaKeys.detail(id) });
      queryClient.invalidateQueries({ queryKey: lembagaKeys.all });
    },
  });
}

/** Update tier lembaga */
export function useUpdateTier(id: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (tier: 'starter' | 'premium') =>
      fetchJson(`/api/lembaga/${id}/tier`, {
        method: 'PATCH',
        body: JSON.stringify({ tier }),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: lembagaKeys.detail(id) });
      queryClient.invalidateQueries({ queryKey: lembagaKeys.all });
      queryClient.invalidateQueries({ queryKey: lembagaKeys.stats() });
    },
  });
}

/** Hapus lembaga */
export function useDeleteLembaga() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) =>
      fetchJson(`/api/lembaga/${id}`, {
        method: 'DELETE',
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: lembagaKeys.all });
      queryClient.invalidateQueries({ queryKey: lembagaKeys.stats() });
    },
  });
}

/** Buat unit baru */
export function useCreateUnit(lembagaId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (data: CreateUnitPayload) =>
      fetchJson(`/api/lembaga/${lembagaId}/unit`, {
        method: 'POST',
        body: JSON.stringify(data),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: lembagaKeys.units(lembagaId) });
      queryClient.invalidateQueries({ queryKey: lembagaKeys.detail(lembagaId) });
    },
  });
}

/** Update unit */
export function useUpdateUnit(lembagaId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateUnitPayload }) =>
      fetchJson(`/api/lembaga/${lembagaId}/unit/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: lembagaKeys.units(lembagaId) });
    },
  });
}

/** Hapus unit */
export function useDeleteUnit(lembagaId: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (unitId: string) =>
      fetchJson(`/api/lembaga/${lembagaId}/unit/${unitId}`, {
        method: 'DELETE',
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: lembagaKeys.units(lembagaId) });
      queryClient.invalidateQueries({ queryKey: lembagaKeys.detail(lembagaId) });
    },
  });
}
