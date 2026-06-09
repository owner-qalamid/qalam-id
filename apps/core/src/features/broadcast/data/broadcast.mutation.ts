'use client';

import { createBrowserClient } from '@qalam/auth';
import type { BroadcastFormData, PengumumanFormData } from './broadcast.types';

export async function createBroadcast(data: BroadcastFormData) {
  const supabase = createBrowserClient();

  const { data: result, error } = await supabase
    .from('broadcast')
    .insert({
      unit_id: data.unitId,
      judul: data.judul,
      isi: data.isi,
      target_role: data.targetRole,
    })
    .select()
    .single();

  if (error) throw new Error(error.message);
  return result;
}

export async function deleteBroadcast(id: string) {
  const supabase = createBrowserClient();

  const { error } = await supabase.from('broadcast').delete().eq('id', id);

  if (error) throw new Error(error.message);
}

export async function createPengumuman(data: PengumumanFormData) {
  const supabase = createBrowserClient();

  const { data: result, error } = await supabase
    .from('pengumuman')
    .insert({
      unit_id: data.unitId,
      judul: data.judul,
      isi: data.isi,
    })
    .select()
    .single();

  if (error) throw new Error(error.message);
  return result;
}

export async function publishPengumuman(id: string) {
  const supabase = createBrowserClient();

  const { data: result, error } = await supabase
    .from('pengumuman')
    .update({ published_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single();

  if (error) throw new Error(error.message);
  return result;
}
