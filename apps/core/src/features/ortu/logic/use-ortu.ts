'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  getOrtuList,
  getOrtuById,
  searchOrtu,
  getAnakByOrtu,
} from '../data/ortu.query';
import {
  createOrtu,
  updateOrtu,
  linkOrtuToSiswa,
  unlinkOrtuFromSiswa,
} from '../data/ortu.mutation';
import type { CreateOrtuInput, LinkOrtuToSiswaInput } from '../data/ortu.types';

const ORTU_KEYS = {
  all: ['ortu'] as const,
  list: (unitId: string, params?: Record<string, unknown>) =>
    [...ORTU_KEYS.all, 'list', unitId, params] as const,
  detail: (id: string) => [...ORTU_KEYS.all, 'detail', id] as const,
  search: (query: string) => [...ORTU_KEYS.all, 'search', query] as const,
  anak: (ortuUserId: string) => [...ORTU_KEYS.all, 'anak', ortuUserId] as const,
};

export function useOrtuList(
  unitId: string,
  params?: {
    page?: number;
    pageSize?: number;
    search?: string;
  },
) {
  return useQuery({
    queryKey: ORTU_KEYS.list(unitId, params as Record<string, unknown>),
    queryFn: () => getOrtuList(unitId, params),
    enabled: !!unitId,
  });
}

export function useOrtuById(id: string) {
  return useQuery({
    queryKey: ORTU_KEYS.detail(id),
    queryFn: () => getOrtuById(id),
    enabled: !!id,
  });
}

export function useSearchOrtu(query: string) {
  return useQuery({
    queryKey: ORTU_KEYS.search(query),
    queryFn: () => searchOrtu(query),
    enabled: query.length >= 2,
  });
}

export function useAnakByOrtu(ortuUserId: string) {
  return useQuery({
    queryKey: ORTU_KEYS.anak(ortuUserId),
    queryFn: () => getAnakByOrtu(ortuUserId),
    enabled: !!ortuUserId,
  });
}

export function useCreateOrtu() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateOrtuInput) => createOrtu(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ORTU_KEYS.all });
    },
  });
}

export function useUpdateOrtu() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: Partial<CreateOrtuInput>;
    }) => updateOrtu(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ORTU_KEYS.all });
    },
  });
}

export function useLinkOrtuToSiswa() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: LinkOrtuToSiswaInput) => linkOrtuToSiswa(input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ORTU_KEYS.all });
    },
  });
}

export function useUnlinkOrtuFromSiswa() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      ortuUserId,
      siswaId,
    }: {
      ortuUserId: string;
      siswaId: string;
    }) => unlinkOrtuFromSiswa(ortuUserId, siswaId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ORTU_KEYS.all });
    },
  });
}
