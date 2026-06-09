'use client';

import type { CreateDonasiInput, DonasiStatus } from './donasi.types';

export async function createDonasi(
  data: CreateDonasiInput
): Promise<{ id: string }> {
  const res = await fetch('/api/donasi', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Gagal menyimpan donasi');
  return res.json();
}

export async function updateDonasiStatus(
  id: string,
  status: DonasiStatus
): Promise<void> {
  const res = await fetch(`/api/donasi/${encodeURIComponent(id)}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status }),
  });
  if (!res.ok) throw new Error('Gagal mengupdate status donasi');
}
