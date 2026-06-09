'use client';

import { useQuery } from '@tanstack/react-query';
import {
  getLaporanSiswa,
  getLaporanGuru,
  getLaporanAbsensi,
  getLaporanKeuangan,
  getRekapSiswaPerKelas,
  getRekapAbsensiPerKelas,
} from '../data/laporan.query';
import type { LaporanFilterParams } from '../data/laporan.types';

export function useLaporanSiswa(unitId?: string, params?: LaporanFilterParams) {
  return useQuery({
    queryKey: ['laporan-siswa', unitId, params],
    queryFn: () => getLaporanSiswa(unitId, params),
  });
}

export function useLaporanGuru(unitId?: string) {
  return useQuery({
    queryKey: ['laporan-guru', unitId],
    queryFn: () => getLaporanGuru(unitId),
  });
}

export function useLaporanAbsensi(unitId?: string, params?: LaporanFilterParams) {
  return useQuery({
    queryKey: ['laporan-absensi', unitId, params],
    queryFn: () => getLaporanAbsensi(unitId, params),
    enabled: true,
  });
}

export function useLaporanKeuangan(unitId?: string, params?: LaporanFilterParams) {
  return useQuery({
    queryKey: ['laporan-keuangan', unitId, params],
    queryFn: () => getLaporanKeuangan(unitId, params),
  });
}

export function useRekapSiswaPerKelas(unitId?: string) {
  return useQuery({
    queryKey: ['rekap-siswa-perkelas', unitId],
    queryFn: () => getRekapSiswaPerKelas(unitId),
  });
}

export function useRekapAbsensiPerKelas(unitId?: string, params?: LaporanFilterParams) {
  return useQuery({
    queryKey: ['rekap-absensi-perkelas', unitId, params],
    queryFn: () => getRekapAbsensiPerKelas(unitId, params),
  });
}
