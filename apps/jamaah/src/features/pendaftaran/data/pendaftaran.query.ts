'use client';

import type { CekPendaftaranResult } from './pendaftaran.types';

export async function getPendaftaranByEmail(
  email: string
): Promise<CekPendaftaranResult> {
  const res = await fetch(
    `/api/pendaftaran/cek?email=${encodeURIComponent(email)}`
  );
  if (!res.ok) throw new Error('Gagal mengecek pendaftaran');
  return res.json();
}

export async function getUnits(
  lembagaId?: string
): Promise<{ id: string; nama: string; type: string }[]> {
  const res = await fetch(
    `/api/units?lembagaId=${encodeURIComponent(lembagaId ?? '')}`
  );
  if (!res.ok) throw new Error('Gagal mengambil data unit');
  return res.json();
}
