'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getTagihanList, getTagihanById, getTagihanStats } from '../data/tagihan.query';
import { createTagihan, updateTagihan, deleteTagihan, createPembayaran } from '../data/tagihan.mutation';
import type { TagihanFormData, PembayaranFormData } from '../data/tagihan.types';
import { useTenant } from '@/lib/tenant-context';

export function useTagihanList(params?: {
  unitId?: string;
  tahun?: number;
  bulan?: number;
  status?: string;
  jenis?: string;
  siswaId?: string;
}) {
  const { lembagaId } = useTenant();

  return useQuery({
    queryKey: ['tagihan', 'list', lembagaId, params],
    queryFn: () =>
      getTagihanList({
        lembagaId: lembagaId!,
        ...params,
      }),
    enabled: !!lembagaId,
  });
}

export function useTagihanById(id: string) {
  return useQuery({
    queryKey: ['tagihan', id],
    queryFn: () => getTagihanById(id),
    enabled: !!id,
  });
}

export function useTagihanStats(params?: {
  unitId?: string;
  tahun?: number;
}) {
  const { lembagaId } = useTenant();

  return useQuery({
    queryKey: ['tagihan', 'stats', lembagaId, params],
    queryFn: () =>
      getTagihanStats({
        lembagaId: lembagaId!,
        ...params,
      }),
    enabled: !!lembagaId,
  });
}

export function useCreateTagihan() {
  const queryClient = useQueryClient();
  const { lembagaId } = useTenant();

  return useMutation({
    mutationFn: (data: TagihanFormData) =>
      createTagihan({ ...data, lembagaId: lembagaId! }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tagihan'] });
    },
  });
}

export function useUpdateTagihan() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<TagihanFormData> }) =>
      updateTagihan(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tagihan'] });
    },
  });
}

export function useDeleteTagihan() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deleteTagihan(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tagihan'] });
    },
  });
}

export function useCreatePembayaran() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: PembayaranFormData) => createPembayaran(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tagihan'] });
    },
  });
}
