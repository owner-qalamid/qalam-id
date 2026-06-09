'use client';

import { createBrowserClient } from '@qalam/auth';
import type { TagihanFormData, PembayaranFormData } from './tagihan.types';

export async function createTagihan(data: TagihanFormData & { lembagaId: string }) {
  const supabase = createBrowserClient();

  const { data: result, error } = await supabase
    .from('tagihan')
    .insert({
      siswa_id: data.siswaId,
      bulan: data.bulan,
      tahun: data.tahun,
      jumlah: data.jumlah,
      jenis: data.jenis,
    })
    .select()
    .single();

  if (error) throw new Error(error.message);
  return result;
}

export async function updateTagihan(
  id: string,
  data: Partial<TagihanFormData>,
) {
  const supabase = createBrowserClient();

  const payload: Record<string, unknown> = {};
  if (data.siswaId !== undefined) payload.siswa_id = data.siswaId;
  if (data.bulan !== undefined) payload.bulan = data.bulan;
  if (data.tahun !== undefined) payload.tahun = data.tahun;
  if (data.jumlah !== undefined) payload.jumlah = data.jumlah;
  if (data.jenis !== undefined) payload.jenis = data.jenis;

  const { data: result, error } = await supabase
    .from('tagihan')
    .update(payload)
    .eq('id', id)
    .select()
    .single();

  if (error) throw new Error(error.message);
  return result;
}

export async function deleteTagihan(id: string) {
  const supabase = createBrowserClient();

  // Delete related pembayaran first
  await supabase.from('pembayaran').delete().eq('tagihan_id', id);

  const { error } = await supabase.from('tagihan').delete().eq('id', id);

  if (error) throw new Error(error.message);
}

export async function createPembayaran(data: PembayaranFormData) {
  const supabase = createBrowserClient();

  // Insert payment
  const { data: payment, error: paymentError } = await supabase
    .from('pembayaran')
    .insert({
      tagihan_id: data.tagihanId,
      tanggal: data.tanggal,
      jumlah: data.jumlah,
      metode: data.metode,
      bukti_url: data.buktiUrl || null,
    })
    .select()
    .single();

  if (paymentError) throw new Error(paymentError.message);

  // Check if total payments >= tagihan amount to auto-update status
  const { data: tagihan } = await supabase
    .from('tagihan')
    .select('jumlah')
    .eq('id', data.tagihanId)
    .single();

  const { data: allPayments } = await supabase
    .from('pembayaran')
    .select('jumlah')
    .eq('tagihan_id', data.tagihanId);

  if (tagihan && allPayments) {
    const totalPaid = allPayments.reduce((sum, p) => sum + p.jumlah, 0);
    const newStatus = totalPaid >= tagihan.jumlah ? 'lunas' : 'angsuran';

    await supabase
      .from('tagihan')
      .update({ status: newStatus })
      .eq('id', data.tagihanId);
  }

  return payment;
}
