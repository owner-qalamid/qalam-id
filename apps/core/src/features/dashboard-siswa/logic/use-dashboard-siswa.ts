'use client';

import { useQuery } from '@tanstack/react-query';
import {
  getSiswaProfile,
  getSiswaKelas,
  getSiswaNilai,
  getSiswaAbsensi,
  getSiswaTagihan,
  getSiswaRaport,
} from '../data/dashboard.query';
import type { Semester } from '../data/dashboard.types';

export function useSiswaProfile(siswaId: string | null) {
  return useQuery({
    queryKey: ['siswa-profile', siswaId],
    queryFn: () => getSiswaProfile(siswaId!),
    enabled: !!siswaId,
  });
}

export function useSiswaKelas(siswaId: string | null) {
  return useQuery({
    queryKey: ['siswa-kelas', siswaId],
    queryFn: () => getSiswaKelas(siswaId!),
    enabled: !!siswaId,
  });
}

export function useSiswaNilai(siswaId: string | null, semester?: Semester) {
  return useQuery({
    queryKey: ['siswa-nilai', siswaId, semester],
    queryFn: () => getSiswaNilai(siswaId!, semester),
    enabled: !!siswaId,
  });
}

export function useSiswaAbsensi(siswaId: string | null, semester?: Semester) {
  return useQuery({
    queryKey: ['siswa-absensi', siswaId, semester],
    queryFn: () => getSiswaAbsensi(siswaId!, semester),
    enabled: !!siswaId,
  });
}

export function useSiswaTagihan(siswaId: string | null) {
  return useQuery({
    queryKey: ['siswa-tagihan', siswaId],
    queryFn: () => getSiswaTagihan(siswaId!),
    enabled: !!siswaId,
  });
}

export function useSiswaRaport(siswaId: string | null) {
  return useQuery({
    queryKey: ['siswa-raport', siswaId],
    queryFn: () => getSiswaRaport(siswaId!),
    enabled: !!siswaId,
  });
}
