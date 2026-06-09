'use client';

import type { UserProfile } from './profile.types';

export async function getUserProfile(userId: string): Promise<UserProfile> {
  const res = await fetch(`/api/profile/${encodeURIComponent(userId)}`);
  if (!res.ok) throw new Error('Gagal mengambil data profil');
  return res.json();
}
