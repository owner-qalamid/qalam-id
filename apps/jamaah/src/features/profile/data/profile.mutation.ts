'use client';

import type { UpdateProfileInput } from './profile.types';

export async function updateProfile(
  userId: string,
  data: UpdateProfileInput
): Promise<void> {
  const res = await fetch(`/api/profile/${encodeURIComponent(userId)}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Gagal mengupdate profil');
}
