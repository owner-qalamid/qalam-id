import type { Broadcast, Pengumuman } from '@qalam/database';

export type BroadcastWithUnit = Broadcast & {
  unit?: { id: string; nama: string } | null;
};

export type PengumumanWithUnit = Pengumuman & {
  unit?: { id: string; nama: string } | null;
};

export type TargetRole = 'ortu' | 'semua';
