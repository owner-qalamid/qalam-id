'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  getSiswaList,
  getSiswaById,
  getSiswaCount,
} from '../data/siswa.query';
import {
  createSiswa,
  updateSiswa,
  deleteSiswa,
} from '../data/siswa.mutation';
import type { SiswaFilterParams, SiswaSortParams } from '../data/siswa.types';
import type { NewSiswa } from '@qalam/database';

const SISWA_KEYS = {
  all: ['siswa'] as const,
  list: (unitId: string, params?: Record<string, unknown>) =>
    [...SISWA_KEYS.all, 'list', unitId, params] as const,
  detail: (id: string) => [...SISWA_KEYS.all, 'detail', id] as const,
  count: (unitId: string) => [...SISWA_KEYS.all, 'count', unitId] as const,
};

export function useSiswaList(
  unitId: string,
  params?: {
    page?: number;
    pageSize?: number;
    filters?: SiswaFilterParams;
    sort?: SiswaSortParams;
  },
) {
  return useQuery({
    queryKey: SISWA_KEYS.list(unitId, params as Record<string, unknown>),
    queryFn: () => getSiswaList(unitId, params),
    enabled: !!unitId,
  });
}

export function useSiswaById(id: string) {
  return useQuery({
    queryKey: SISWA_KEYS.detail(id),
    queryFn: () => getSiswaById(id),
    enabled: !!id,
  });
}

export function useSiswaCount(unitId: string) {
  return useQuery({
    queryKey: SISWA_KEYS.count(unitId),
    queryFn: () => getSiswaCount(unitId),
    enabled: !!unitId,
  });
}

export function useCreateSiswa() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: NewSiswa) => createSiswa(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: SISWA_KEYS.all });
    },
  });
}

export function useUpdateSiswa() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<NewSiswa> }) =>
      updateSiswa(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: SISWA_KEYS.all });
    },
  });
}

export function useDeleteSiswa() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deleteSiswa(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: SISWA_KEYS.all });
    },
  });
}
