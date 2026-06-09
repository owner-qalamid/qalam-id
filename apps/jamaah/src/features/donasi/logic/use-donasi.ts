'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getDonasiByUser, getDonasiStats, getDonasiById } from '../data/donasi.query';
import { createDonasi, updateDonasiStatus } from '../data/donasi.mutation';
import type { CreateDonasiInput, DonasiStatus } from '../data/donasi.types';

export function useDonasiList(userId: string | undefined, lembagaId: string | undefined) {
  return useQuery({
    queryKey: ['donasi', 'list', userId, lembagaId],
    queryFn: () => getDonasiByUser(userId!, lembagaId!),
    enabled: !!userId && !!lembagaId,
  });
}

export function useDonasiStats(userId: string | undefined, lembagaId: string | undefined) {
  return useQuery({
    queryKey: ['donasi', 'stats', userId, lembagaId],
    queryFn: () => getDonasiStats(userId!, lembagaId!),
    enabled: !!userId && !!lembagaId,
  });
}

export function useDonasiById(id: string | undefined) {
  return useQuery({
    queryKey: ['donasi', id],
    queryFn: () => getDonasiById(id!),
    enabled: !!id,
  });
}

export function useCreateDonasi() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateDonasiInput) => createDonasi(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['donasi'] });
    },
  });
}

export function useUpdateDonasiStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, status }: { id: string; status: DonasiStatus }) =>
      updateDonasiStatus(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['donasi'] });
    },
  });
}
