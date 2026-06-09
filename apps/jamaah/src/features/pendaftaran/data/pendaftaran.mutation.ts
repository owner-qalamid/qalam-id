'use client';

import type { CreatePendaftaranInput } from './pendaftaran.types';

export async function createPendaftaran(
  data: CreatePendaftaranInput
): Promise<{ id: string }> {
  const res = await fetch('/api/pendaftaran', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      ...data,
      status: 'pending',
    }),
  });
  if (!res.ok) throw new Error('Gagal mendaftarkan calon siswa');
  return res.json();
}
