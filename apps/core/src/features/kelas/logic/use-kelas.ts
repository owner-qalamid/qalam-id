'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getKelasList, getKelasById, getKelasCount, getKelasByUnit } from '../data/kelas.query';
import { createKelas, updateKelas, deleteKelas } from '../data/kelas.mutation';
import { getGuruList } from '../../guru/data/guru.query';
import type { KelasFilterParams, KelasSortParams } from '../data/kelas.types';
import type { NewKelas } from '@qalam/database';

const KELAS_KEYS = {
  all: ['kelas'] as const,
  list: (unitId: string, params?: Record<string, unknown>) =>
    [...KELAS_KEYS.all, 'list', unitId, params] as const,
  detail: (id: string) => [...KELAS_KEYS.all, 'detail', id] as const,
  count: (unitId: string) => [...KELAS_KEYS.all, 'count', unitId] as const,
  byUnit: (unitId: string) => [...KELAS_KEYS.all, 'byUnit', unitId] as const,
};

export function useKelasList(
  unitId: string,
  params?: {
    page?: number;
    pageSize?: number;
    filters?: KelasFilterParams;
    sort?: KelasSortParams;
  },
) {
  return useQuery({
    queryKey: KELAS_KEYS.list(unitId, params as Record<string, unknown>),
    queryFn: () => getKelasList(unitId, params),
    enabled: !!unitId,
  });
}

export function useKelasById(id: string) {
  return useQuery({
    queryKey: KELAS_KEYS.detail(id),
    queryFn: () => getKelasById(id),
    enabled: !!id,
  });
}

export function useKelasCount(unitId: string) {
  return useQuery({
    queryKey: KELAS_KEYS.count(unitId),
    queryFn: () => getKelasCount(unitId),
    enabled: !!unitId,
  });
}

export function useKelasByUnit(unitId: string) {
  return useQuery({
    queryKey: KELAS_KEYS.byUnit(unitId),
    queryFn: () => getKelasByUnit(unitId),
    enabled: !!unitId,
  });
}

export function useGuruOptionList(unitId: string) {
  return useQuery({
    queryKey: ['guru', 'list', unitId, { all: true }],
    queryFn: () => getGuruList(unitId, { pageSize: 999 }),
    enabled: !!unitId,
    select: (data) => data.data,
  });
}

export function useCreateKelas() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: NewKelas) => createKelas(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: KELAS_KEYS.all });
    },
  });
}

export function useUpdateKelas() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<NewKelas> }) =>
      updateKelas(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: KELAS_KEYS.all });
    },
  });
}

export function useDeleteKelas() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deleteKelas(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: KELAS_KEYS.all });
    },
  });
}
