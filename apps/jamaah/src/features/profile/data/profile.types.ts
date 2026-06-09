'use client';

import type { User } from '@qalam/database';

export type UserProfile = Pick<User, 'id' | 'nama' | 'email' | 'phone' | 'avatarUrl'>;

export type UpdateProfileInput = {
  nama: string;
  phone?: string | null;
  avatarUrl?: string | null;
};
