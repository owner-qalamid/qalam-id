'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getDonasiList, getDonasiById, getDonasiStats } from '../data/donasi.query';
import { createDonasi, updateDonasiStatus, deleteDonasi } from '../data/donasi.mutation';
import type { DonasiFormData } from '../data/donasi.types';
import { useTenant } from '@/lib/tenant-context';

export function useDonasiList(params?: {
  unitId?: string;
  status?: string;
}) {
  const { lembagaId } = useTenant();

  return useQuery({
    queryKey: ['donasi', 'list', lembagaId, params],
    queryFn: () =>
      getDonasiList({
        lembagaId: lembagaId!,
        ...params,
      }),
    enabled: !!lembagaId,
  });
}

export function useDonasiById(id: string) {
  return useQuery({
    queryKey: ['donasi', id],
    queryFn: () => getDonasiById(id),
    enabled: !!id,
  });
}

export function useDonasiStats(params?: { unitId?: string }) {
  const { lembagaId } = useTenant();

  return useQuery({
    queryKey: ['donasi', 'stats', lembagaId, params],
    queryFn: () =>
      getDonasiStats({
        lembagaId: lembagaId!,
        ...params,
      }),
    enabled: !!lembagaId,
  });
}

export function useCreateDonasi() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: DonasiFormData) => createDonasi(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['donasi'] });
    },
  });
}

export function useUpdateDonasiStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      status,
    }: {
      id: string;
      status: 'diterima' | 'ditolak';
    }) => updateDonasiStatus(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['donasi'] });
    },
  });
}

export function useDeleteDonasi() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deleteDonasi(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['donasi'] });
    },
  });
}
