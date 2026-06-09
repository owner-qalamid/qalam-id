'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  getBroadcastList,
  getBroadcastById,
  getPengumumanList,
  getPengumumanById,
} from '../data/broadcast.query';
import {
  createBroadcast,
  deleteBroadcast,
  createPengumuman,
  publishPengumuman,
} from '../data/broadcast.mutation';
import type { BroadcastFormData, PengumumanFormData } from '../data/broadcast.types';
import { useTenant } from '@/lib/tenant-context';

export function useBroadcastList(params?: { unitId?: string }) {
  const { lembagaId } = useTenant();

  return useQuery({
    queryKey: ['broadcast', 'list', lembagaId, params],
    queryFn: () =>
      getBroadcastList({
        lembagaId: lembagaId!,
        ...params,
      }),
    enabled: !!lembagaId,
  });
}

export function useBroadcastById(id: string) {
  return useQuery({
    queryKey: ['broadcast', id],
    queryFn: () => getBroadcastById(id),
    enabled: !!id,
  });
}

export function usePengumumanList(params?: {
  unitId?: string;
  publishedOnly?: boolean;
}) {
  const { lembagaId } = useTenant();

  return useQuery({
    queryKey: ['pengumuman', 'list', lembagaId, params],
    queryFn: () =>
      getPengumumanList({
        lembagaId: lembagaId!,
        ...params,
      }),
    enabled: !!lembagaId,
  });
}

export function usePengumumanById(id: string) {
  return useQuery({
    queryKey: ['pengumuman', id],
    queryFn: () => getPengumumanById(id),
    enabled: !!id,
  });
}

export function useCreateBroadcast() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: BroadcastFormData) => createBroadcast(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['broadcast'] });
    },
  });
}

export function useDeleteBroadcast() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deleteBroadcast(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['broadcast'] });
    },
  });
}

export function useCreatePengumuman() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: PengumumanFormData) => createPengumuman(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['pengumuman'] });
    },
  });
}

export function usePublishPengumuman() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => publishPengumuman(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['pengumuman'] });
    },
  });
}
