'use client';

import { createBrowserClient } from '@qalam/auth';
import type { Tagihan, Pembayaran } from '@qalam/database';
import type { TagihanStats, TagihanWithRelations } from './tagihan.types';

export async function getTagihanList(params: {
  lembagaId: string;
  unitId?: string;
  tahun?: number;
  bulan?: number;
  status?: string;
  jenis?: string;
  siswaId?: string;
}): Promise<TagihanWithRelations[]> {
  const supabase = createBrowserClient();

  let query = supabase
    .from('tagihan')
    .select('*, siswa:siswa_id(id, nama, nis), pembayaran(*)')
    .order('tahun', { ascending: false })
    .order('bulan', { ascending: false });

  if (params.unitId) {
    // Filter via siswa -> unit
    const { data: siswaIds } = await supabase
      .from('siswa')
      .select('id')
      .eq('unit_id', params.unitId);

    if (siswaIds && siswaIds.length > 0) {
      query = query.in('siswa_id', siswaIds.map((s) => s.id));
    } else {
      return [];
    }
  }

  if (params.siswaId) {
    query = query.eq('siswa_id', params.siswaId);
  }
  if (params.tahun) {
    query = query.eq('tahun', params.tahun);
  }
  if (params.bulan) {
    query = query.eq('bulan', params.bulan);
  }
  if (params.status) {
    query = query.eq('status', params.status);
  }
  if (params.jenis) {
    query = query.eq('jenis', params.jenis);
  }

  const { data, error } = await query;

  if (error) {
    console.error('Error fetching tagihan list:', error);
    return [];
  }

  return (data as unknown as TagihanWithRelations[]) || [];
}

export async function getTagihanById(id: string): Promise<TagihanWithRelations | null> {
  const supabase = createBrowserClient();

  const { data, error } = await supabase
    .from('tagihan')
    .select('*, siswa:siswa_id(id, nama, nis), pembayaran(*)')
    .eq('id', id)
    .single();

  if (error) {
    console.error('Error fetching tagihan:', error);
    return null;
  }

  return data as unknown as TagihanWithRelations;
}

export async function getTagihanBySiswa(
  siswaId: string,
  tahun?: number,
): Promise<TagihanWithRelations[]> {
  const supabase = createBrowserClient();

  let query = supabase
    .from('tagihan')
    .select('*, siswa:siswa_id(id, nama, nis), pembayaran(*)')
    .eq('siswa_id', siswaId)
    .order('tahun', { ascending: false })
    .order('bulan', { ascending: false });

  if (tahun) {
    query = query.eq('tahun', tahun);
  }

  const { data, error } = await query;

  if (error) {
    console.error('Error fetching tagihan by siswa:', error);
    return [];
  }

  return (data as unknown as TagihanWithRelations[]) || [];
}

export async function getTagihanStats(params: {
  lembagaId: string;
  unitId?: string;
  tahun?: number;
}): Promise<TagihanStats> {
  const supabase = createBrowserClient();

  let query = supabase
    .from('tagihan')
    .select('*, siswa:siswa_id!inner(unit_id)')
    .eq('tahun', params.tahun || new Date().getFullYear());

  if (params.unitId) {
    query = query.eq('siswa.unit_id', params.unitId);
  }

  const { data, error } = await query;

  if (error) {
    console.error('Error fetching tagihan stats:', error);
    return {
      totalTagihan: 0,
      totalJumlah: 0,
      totalLunas: 0,
      totalPiutang: 0,
      persentaseLunas: 0,
    };
  }

  const tagihanList = (data as unknown as Tagihan[]) || [];
  const totalJumlah = tagihanList.reduce((sum, t) => sum + t.jumlah, 0);
  const totalLunas = tagihanList
    .filter((t) => t.status === 'lunas')
    .reduce((sum, t) => sum + t.jumlah, 0);
  const totalPiutang = totalJumlah - totalLunas;

  return {
    totalTagihan: tagihanList.length,
    totalJumlah,
    totalLunas,
    totalPiutang,
    persentaseLunas: totalJumlah > 0 ? Math.round((totalLunas / totalJumlah) * 100) : 0,
  };
}
