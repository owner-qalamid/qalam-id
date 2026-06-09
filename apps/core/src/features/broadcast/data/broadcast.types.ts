import type { Broadcast, Pengumuman } from '@qalam/database';

export interface BroadcastWithRelations extends Broadcast {
  unit?: {
    id: string;
    nama: string;
  };
}

export interface PengumumanWithRelations extends Pengumuman {
  unit?: {
    id: string;
    nama: string;
  };
}

export interface BroadcastFormData {
  unitId: string;
  judul: string;
  isi: string;
  targetRole: 'ortu' | 'guru' | 'semua';
}

export interface PengumumanFormData {
  unitId: string;
  judul: string;
  isi: string;
}

export const TARGET_ROLE_LABEL: Record<string, string> = {
  ortu: 'Orang Tua',
  guru: 'Guru',
  semua: 'Semua (Ortu & Guru)',
};
