'use client';

import type { DonasiWithUnit, DonasiStats } from './donasi.types';

export async function getDonasiByUser(
  userId?: string,
  lembagaId?: string
): Promise<DonasiWithUnit[]> {
  const res = await fetch(
    `/api/donasi?userId=${encodeURIComponent(userId ?? '')}&lembagaId=${encodeURIComponent(lembagaId ?? '')}`
  );
  if (!res.ok) throw new Error('Gagal mengambil data donasi');
  return res.json();
}

export async function getDonasiStats(
  userId?: string,
  lembagaId?: string
): Promise<DonasiStats> {
  const res = await fetch(
    `/api/donasi/stats?userId=${encodeURIComponent(userId ?? '')}&lembagaId=${encodeURIComponent(lembagaId ?? '')}`
  );
  if (!res.ok) throw new Error('Gagal mengambil statistik donasi');
  return res.json();
}

export async function getDonasiById(id: string): Promise<DonasiWithUnit | null> {
  const res = await fetch(`/api/donasi/${encodeURIComponent(id)}`);
  if (!res.ok) throw new Error('Gagal mengambil detail donasi');
  return res.json();
}
