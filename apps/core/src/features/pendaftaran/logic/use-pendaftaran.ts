'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  getPendaftaranList,
  getPendaftaranById,
  getPendaftaranCount,
} from '../data/pendaftaran.query';
import {
  createPendaftaran,
  updatePendaftaranStatus,
  konfirmasiPendaftaran,
} from '../data/pendaftaran.mutation';
import type {
  PendaftaranFilterParams,
  CreatePendaftaranInput,
  UpdatePendaftaranStatusInput,
} from '../data/pendaftaran.types';

const PENDAFTARAN_KEYS = {
  all: ['pendaftaran'] as const,
  list: (lembagaId: string, params?: Record<string, unknown>) =>
    [...PENDAFTARAN_KEYS.all, 'list', lembagaId, params] as const,
  detail: (id: string) => [...PENDAFTARAN_KEYS.all, 'detail', id] as const,
  count: (lembagaId: string, status?: string) =>
    [...PENDAFTARAN_KEYS.all, 'count', lembagaId, status] as const,
};

export function usePendaftaranList(
  lembagaId: string,
  params?: {
    page?: number;
    pageSize?: number;
    filters?: PendaftaranFilterParams;
  },
) {
  return useQuery({
    queryKey: PENDAFTARAN_KEYS.list(
      lembagaId,
      params as Record<string, unknown>,
    ),
    queryFn: () => getPendaftaranList(lembagaId, params),
    enabled: !!lembagaId,
  });
}

export function usePendaftaranById(id: string) {
  return useQuery({
    queryKey: PENDAFTARAN_KEYS.detail(id),
    queryFn: () => getPendaftaranById(id),
    enabled: !!id,
  });
}

export function usePendaftaranCount(lembagaId: string, status?: string) {
  return useQuery({
    queryKey: PENDAFTARAN_KEYS.count(lembagaId, status),
    queryFn: () => getPendaftaranCount(lembagaId, status),
    enabled: !!lembagaId,
  });
}

export function useCreatePendaftaran() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreatePendaftaranInput) => createPendaftaran(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: PENDAFTARAN_KEYS.all });
    },
  });
}

export function useUpdatePendaftaranStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: UpdatePendaftaranStatusInput) =>
      updatePendaftaranStatus(input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: PENDAFTARAN_KEYS.all });
    },
  });
}

export function useKonfirmasiPendaftaran() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      unitId,
    }: {
      id: string;
      unitId: string;
    }) => konfirmasiPendaftaran(id, unitId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: PENDAFTARAN_KEYS.all });
      queryClient.invalidateQueries({ queryKey: ['siswa'] });
    },
  });
}
