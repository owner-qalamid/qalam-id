'use client';

import { createBrowserClient } from '@qalam/auth';
import type { Donasi } from '@qalam/database';
import type { DonasiStats, DonasiWithRelations } from './donasi.types';

export async function getDonasiList(params: {
  lembagaId: string;
  unitId?: string;
  status?: string;
}): Promise<DonasiWithRelations[]> {
  const supabase = createBrowserClient();

  let query = supabase
    .from('donasi')
    .select('*')
    .eq('lembaga_id', params.lembagaId)
    .order('tanggal', { ascending: false });

  if (params.unitId) {
    query = query.eq('unit_id', params.unitId);
  }
  if (params.status) {
    query = query.eq('status', params.status);
  }

  const { data, error } = await query;

  if (error) {
    console.error('Error fetching donasi list:', error);
    return [];
  }

  return (data as unknown as DonasiWithRelations[]) || [];
}

export async function getDonasiById(id: string): Promise<DonasiWithRelations | null> {
  const supabase = createBrowserClient();

  const { data, error } = await supabase
    .from('donasi')
    .select('*')
    .eq('id', id)
    .single();

  if (error) {
    console.error('Error fetching donasi:', error);
    return null;
  }

  return data as unknown as DonasiWithRelations;
}

export async function getDonasiStats(params: {
  lembagaId: string;
  unitId?: string;
}): Promise<DonasiStats> {
  const supabase = createBrowserClient();

  let query = supabase
    .from('donasi')
    .select('*')
    .eq('lembaga_id', params.lembagaId);

  if (params.unitId) {
    query = query.eq('unit_id', params.unitId);
  }

  const { data, error } = await query;

  if (error) {
    console.error('Error fetching donasi stats:', error);
    return {
      totalDonasi: 0,
      totalJumlah: 0,
      totalPending: 0,
      totalDiterima: 0,
      totalDitolak: 0,
      jumlahBulanIni: 0,
    };
  }

  const donasiList = (data as Donasi[]) || [];
  const now = new Date();
  const bulanIni = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;

  return {
    totalDonasi: donasiList.length,
    totalJumlah: donasiList.reduce((sum, d) => sum + d.jumlah, 0),
    totalPending: donasiList.filter((d) => d.status === 'pending').length,
    totalDiterima: donasiList.filter((d) => d.status === 'diterima').length,
    totalDitolak: donasiList.filter((d) => d.status === 'ditolak').length,
    jumlahBulanIni: donasiList
      .filter((d) => d.tanggal.startsWith(bulanIni))
      .reduce((sum, d) => sum + d.jumlah, 0),
  };
}
