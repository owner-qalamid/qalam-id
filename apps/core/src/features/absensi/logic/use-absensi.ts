'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  getAbsensiList,
  getAbsensiByKelasTanggal,
  getAbsensiCount,
} from '../data/absensi.query';
import {
  createAbsensi,
  updateAbsensi,
  createBulkAbsensi,
} from '../data/absensi.mutation';
import type { AbsensiFilterParams } from '../data/absensi.types';

const ABSENSI_KEYS = {
  all: ['absensi'] as const,
  list: (kelasId: string, params?: Record<string, unknown>) =>
    [...ABSENSI_KEYS.all, 'list', kelasId, params] as const,
  byKelasTanggal: (kelasId: string, tanggal: string) =>
    [...ABSENSI_KEYS.all, 'kelas_tanggal', kelasId, tanggal] as const,
  count: (kelasId: string) => [...ABSENSI_KEYS.all, 'count', kelasId] as const,
};

export function useAbsensiList(
  kelasId: string,
  params?: { filters?: AbsensiFilterParams },
) {
  return useQuery({
    queryKey: ABSENSI_KEYS.list(kelasId, params as Record<string, unknown>),
    queryFn: () => getAbsensiList(kelasId, params),
    enabled: !!kelasId,
  });
}

export function useAbsensiByKelasTanggal(kelasId: string, tanggal: string) {
  return useQuery({
    queryKey: ABSENSI_KEYS.byKelasTanggal(kelasId, tanggal),
    queryFn: () => getAbsensiByKelasTanggal(kelasId, tanggal),
    enabled: !!kelasId && !!tanggal,
  });
}

export function useAbsensiCount(kelasId: string) {
  return useQuery({
    queryKey: ABSENSI_KEYS.count(kelasId),
    queryFn: () => getAbsensiCount(kelasId),
    enabled: !!kelasId,
  });
}

export function useCreateAbsensi() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: {
      siswaId: string;
      kelasId: string;
      tanggal: string;
      status: string;
      keterangan?: string | null;
    }) => createAbsensi(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ABSENSI_KEYS.all });
    },
  });
}

export function useUpdateAbsensi() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: { status?: string; keterangan?: string | null };
    }) => updateAbsensi(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ABSENSI_KEYS.all });
    },
  });
}

export function useCreateBulkAbsensi() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      siswaIds,
      kelasId,
      tanggal,
      statuses,
    }: {
      siswaIds: string[];
      kelasId: string;
      tanggal: string;
      statuses: ('hadir' | 'sakit' | 'izin' | 'alpha')[];
    }) => createBulkAbsensi(siswaIds, kelasId, tanggal, statuses),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ABSENSI_KEYS.all });
    },
  });
}
