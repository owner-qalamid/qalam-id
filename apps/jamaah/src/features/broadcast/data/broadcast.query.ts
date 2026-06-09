'use client';

import type { BroadcastWithUnit, PengumumanWithUnit } from './broadcast.types';

export async function getBroadcastList(
  unitId?: string
): Promise<BroadcastWithUnit[]> {
  const params = new URLSearchParams();
  if (unitId) params.set('unitId', unitId);
  params.set('targetRole', 'ortu');

  const res = await fetch(`/api/broadcast?${params.toString()}`);
  if (!res.ok) throw new Error('Gagal mengambil broadcast');
  return res.json();
}

export async function getPengumumanList(
  unitId?: string
): Promise<PengumumanWithUnit[]> {
  const params = new URLSearchParams();
  if (unitId) params.set('unitId', unitId);

  const res = await fetch(`/api/pengumuman?${params.toString()}`);
  if (!res.ok) throw new Error('Gagal mengambil pengumuman');
  return res.json();
}
