'use client';

import { createBrowserClient } from '@qalam/auth';
import type { DonasiFormData } from './donasi.types';

export async function createDonasi(data: DonasiFormData) {
  const supabase = createBrowserClient();

  const { data: result, error } = await supabase
    .from('donasi')
    .insert({
      lembaga_id: data.lembagaId,
      unit_id: data.unitId || null,
      donatur_user_id: data.donaturUserId || null,
      jumlah: data.jumlah,
      tanggal: data.tanggal,
      keterangan: data.keterangan || null,
      status: data.status || 'pending',
    })
    .select()
    .single();

  if (error) throw new Error(error.message);
  return result;
}

export async function updateDonasiStatus(
  id: string,
  status: 'diterima' | 'ditolak',
) {
  const supabase = createBrowserClient();

  const { data: result, error } = await supabase
    .from('donasi')
    .update({ status })
    .eq('id', id)
    .select()
    .single();

  if (error) throw new Error(error.message);
  return result;
}

export async function deleteDonasi(id: string) {
  const supabase = createBrowserClient();

  const { error } = await supabase.from('donasi').delete().eq('id', id);

  if (error) throw new Error(error.message);
}
