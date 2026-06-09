'use client';

import { useQuery } from '@tanstack/react-query';
import {
  getAnakList,
  getAnakById,
  getAnakNilai,
  getAnakAbsensi,
  getAnakRaport,
  getAnakStats,
} from '../data/anak.query';
import type {
  AnakListItem,
  AnakDetail,
  AnakNilaiItem,
  AnakAbsensiItem,
  AnakRaportItem,
  AnakStats,
} from '../data/anak.types';

export function useAnakList(ortuUserId: string | undefined) {
  return useQuery<AnakListItem[]>({
    queryKey: ['anak', 'list', ortuUserId],
    queryFn: () => getAnakList(ortuUserId!),
    enabled: !!ortuUserId,
  });
}

export function useAnakById(siswaId: string | undefined) {
  return useQuery<AnakDetail | null>({
    queryKey: ['anak', 'detail', siswaId],
    queryFn: () => getAnakById(siswaId!),
    enabled: !!siswaId,
  });
}

export function useAnakNilai(siswaId: string | undefined, semester?: string) {
  return useQuery<AnakNilaiItem[]>({
    queryKey: ['anak', 'nilai', siswaId, semester],
    queryFn: () => getAnakNilai(siswaId!, semester),
    enabled: !!siswaId,
  });
}

export function useAnakAbsensi(siswaId: string | undefined, semester?: string) {
  return useQuery<AnakAbsensiItem[]>({
    queryKey: ['anak', 'absensi', siswaId, semester],
    queryFn: () => getAnakAbsensi(siswaId!, semester),
    enabled: !!siswaId,
  });
}

export function useAnakRaport(siswaId: string | undefined) {
  return useQuery<AnakRaportItem[]>({
    queryKey: ['anak', 'raport', siswaId],
    queryFn: () => getAnakRaport(siswaId!),
    enabled: !!siswaId,
  });
}

export function useAnakStats(siswaId: string | undefined) {
  return useQuery<AnakStats>({
    queryKey: ['anak', 'stats', siswaId],
    queryFn: () => getAnakStats(siswaId!),
    enabled: !!siswaId,
  });
}
