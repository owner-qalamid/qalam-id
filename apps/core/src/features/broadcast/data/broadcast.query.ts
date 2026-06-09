'use client';

import { createBrowserClient } from '@qalam/auth';
import type { Broadcast, Pengumuman } from '@qalam/database';
import type { BroadcastWithRelations, PengumumanWithRelations } from './broadcast.types';

export async function getBroadcastList(params: {
  lembagaId: string;
  unitId?: string;
}): Promise<BroadcastWithRelations[]> {
  const supabase = createBrowserClient();

  let query = supabase
    .from('broadcast')
    .select('*, unit:unit_id(id, nama)')
    .order('created_at', { ascending: false });

  if (params.unitId) {
    query = query.eq('unit_id', params.unitId);
  } else {
    // Filter by units belonging to lembaga
    const { data: units } = await supabase
      .from('unit')
      .select('id')
      .eq('lembaga_id', params.lembagaId);

    if (units && units.length > 0) {
      query = query.in('unit_id', units.map((u) => u.id));
    } else {
      return [];
    }
  }

  const { data, error } = await query;

  if (error) {
    console.error('Error fetching broadcast list:', error);
    return [];
  }

  return (data as unknown as BroadcastWithRelations[]) || [];
}

export async function getBroadcastById(id: string): Promise<BroadcastWithRelations | null> {
  const supabase = createBrowserClient();

  const { data, error } = await supabase
    .from('broadcast')
    .select('*, unit:unit_id(id, nama)')
    .eq('id', id)
    .single();

  if (error) {
    console.error('Error fetching broadcast:', error);
    return null;
  }

  return data as unknown as BroadcastWithRelations;
}

export async function getPengumumanList(params: {
  lembagaId: string;
  unitId?: string;
  publishedOnly?: boolean;
}): Promise<PengumumanWithRelations[]> {
  const supabase = createBrowserClient();

  let query = supabase
    .from('pengumuman')
    .select('*, unit:unit_id(id, nama)')
    .order('created_at', { ascending: false });

  if (params.unitId) {
    query = query.eq('unit_id', params.unitId);
  } else {
    const { data: units } = await supabase
      .from('unit')
      .select('id')
      .eq('lembaga_id', params.lembagaId);

    if (units && units.length > 0) {
      query = query.in('unit_id', units.map((u) => u.id));
    } else {
      return [];
    }
  }

  if (params.publishedOnly) {
    query = query.not('published_at', 'is', null);
  }

  const { data, error } = await query;

  if (error) {
    console.error('Error fetching pengumuman list:', error);
    return [];
  }

  return (data as unknown as PengumumanWithRelations[]) || [];
}

export async function getPengumumanById(id: string): Promise<PengumumanWithRelations | null> {
  const supabase = createBrowserClient();

  const { data, error } = await supabase
    .from('pengumuman')
    .select('*, unit:unit_id(id, nama)')
    .eq('id', id)
    .single();

  if (error) {
    console.error('Error fetching pengumuman:', error);
    return null;
  }

  return data as unknown as PengumumanWithRelations;
}
