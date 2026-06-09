'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getGuruList, getGuruById, getGuruCount } from '../data/guru.query';
import { createGuru, updateGuru, deleteGuru } from '../data/guru.mutation';
import type { GuruFilterParams, GuruSortParams } from '../data/guru.types';
import type { NewGuru } from '@qalam/database';

const GURU_KEYS = {
  all: ['guru'] as const,
  list: (unitId: string, params?: Record<string, unknown>) =>
    [...GURU_KEYS.all, 'list', unitId, params] as const,
  detail: (id: string) => [...GURU_KEYS.all, 'detail', id] as const,
  count: (unitId: string) => [...GURU_KEYS.all, 'count', unitId] as const,
};

export function useGuruList(
  unitId: string,
  params?: {
    page?: number;
    pageSize?: number;
    filters?: GuruFilterParams;
    sort?: GuruSortParams;
  },
) {
  return useQuery({
    queryKey: GURU_KEYS.list(unitId, params as Record<string, unknown>),
    queryFn: () => getGuruList(unitId, params),
    enabled: !!unitId,
  });
}

export function useGuruById(id: string) {
  return useQuery({
    queryKey: GURU_KEYS.detail(id),
    queryFn: () => getGuruById(id),
    enabled: !!id,
  });
}

export function useGuruCount(unitId: string) {
  return useQuery({
    queryKey: GURU_KEYS.count(unitId),
    queryFn: () => getGuruCount(unitId),
    enabled: !!unitId,
  });
}

export function useCreateGuru() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: NewGuru) => createGuru(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: GURU_KEYS.all });
    },
  });
}

export function useUpdateGuru() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<NewGuru> }) =>
      updateGuru(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: GURU_KEYS.all });
    },
  });
}

export function useDeleteGuru() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deleteGuru(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: GURU_KEYS.all });
    },
  });
}
