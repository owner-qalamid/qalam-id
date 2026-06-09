import type { Lembaga } from '@qalam/database';
import type { Unit } from '@qalam/database';
export type { Unit };

/** Filter untuk pencarian daftar lembaga */
export interface LembagaFilter {
  search?: string;
  tier?: 'starter' | 'premium' | '';
  page?: number;
  limit?: number;
  sortBy?: keyof Lembaga;
  sortDir?: 'asc' | 'desc';
}

/** Hasil pencarian paginated */
export interface LembagaListResult {
  data: LembagaWithStats[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

/** Lembaga dengan hitungan relasi */
export interface LembagaWithStats extends Lembaga {
  totalUnit: number;
  totalUser: number;
}

/** Detail lengkap lembaga + relasi */
export interface LembagaDetail extends Lembaga {
  units: Unit[];
  totalUser: number;
  totalGuru: number;
  totalSiswa: number;
}

/** Statistik dashboard */
export interface LembagaStats {
  total: number;
  starter: number;
  premium: number;
  totalActive: number;
  newThisMonth: number;
  byMonth: { bulan: string; count: number }[];
}

/** Payload create lembaga */
export interface CreateLembagaPayload {
  nama: string;
  subdomain: string;
  alamat?: string;
  kontak?: { phone?: string; email?: string; website?: string };
  tier?: 'starter' | 'premium';
}

/** Payload update lembaga */
export interface UpdateLembagaPayload {
  nama?: string;
  subdomain?: string;
  alamat?: string;
  kontak?: { phone?: string; email?: string; website?: string };
}

/** Payload create unit */
export interface CreateUnitPayload {
  nama: string;
  type: string;
  alamat?: string;
  kontak?: { phone?: string; email?: string };
}

/** Payload update unit */
export interface UpdateUnitPayload {
  nama?: string;
  type?: string;
  alamat?: string;
  kontak?: { phone?: string; email?: string };
}
