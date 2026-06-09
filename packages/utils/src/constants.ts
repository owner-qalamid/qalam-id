export const APP_NAME = 'Qalam.id';
export const BASE_DOMAIN = process.env.NEXT_PUBLIC_BASE_DOMAIN || 'qalam.id';
export const APP_URL = process.env.NEXT_PUBLIC_APP_URL || 'https://qalam.id';

export const UNIT_TYPES = [
  'tpq', 'tpa', 'madrasah', 'pesantren',
  'kb', 'tk', 'paud',
  'sd', 'smp', 'sma', 'smk',
  'universitas', 'lembaga_kursus', 'lainnya',
] as const;

export type UnitType = (typeof UNIT_TYPES)[number];

export const UNIT_TYPE_LABELS: Record<UnitType, string> = {
  tpq: 'TPQ',
  tpa: 'TPA',
  madrasah: 'Madrasah',
  pesantren: 'Pesantren',
  kb: 'Kelompok Bermain',
  tk: 'Taman Kanak-Kanak',
  paud: 'PAUD',
  sd: 'SD',
  smp: 'SMP',
  sma: 'SMA',
  smk: 'SMK',
  universitas: 'Universitas',
  lembaga_kursus: 'Lembaga Kursus',
  lainnya: 'Lainnya',
};

export const ROLES = [
  'owner', 'admin_lembaga', 'admin_unit',
  'guru', 'ortu', 'donatur', 'siswa',
] as const;

export type Role = (typeof ROLES)[number];

export const ROLE_LABELS: Record<Role, string> = {
  owner: 'Pemilik Platform',
  admin_lembaga: 'Admin Lembaga',
  admin_unit: 'Admin Unit',
  guru: 'Guru',
  ortu: 'Orang Tua',
  donatur: 'Donatur',
  siswa: 'Siswa',
};

export const TIER_MODULES = {
  starter: ['siswa', 'guru', 'kelas', 'absensi', 'ortu', 'pendaftaran', 'dashboard_siswa', 'dashboard_jamaah'],
  premium: ['tagihan', 'pembayaran', 'donasi', 'broadcast', 'laporan', 'multi_unit', 'website_lembaga'],
} as const;

export type Tier = keyof typeof TIER_MODULES;

export function hasModule(tier: Tier, module: string): boolean {
  const tiers = Object.keys(TIER_MODULES) as Tier[];
  const tierIndex = tiers.indexOf(tier);
  return tiers.slice(0, tierIndex + 1).some((t) =>
    (TIER_MODULES[t] as readonly string[]).includes(module)
  );
}
