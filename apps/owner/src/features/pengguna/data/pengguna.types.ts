import type { Lembaga } from '@qalam/database';
import type { Role } from '@qalam/utils';

/** User record returned by queries */
export interface PenggunaItem {
  id: string;
  nama: string;
  email: string;
  phone: string | null;
  avatarUrl: string | null;
  createdAt: Date;
}

/** One role entry within a lembaga */
export interface PenggunaRole {
  lembagaId: string;
  lembagaNama: string;
  role: Role;
}

/** Full user detail with all lembaga roles */
export interface PenggunaDetail extends PenggunaItem {
  roles: PenggunaRole[];
}

/** Stats summary */
export interface PenggunaStats {
  total: number;
  byRole: Record<Role, number>;
}

/** Params for paginated user list query */
export interface PenggunaListParams {
  search?: string;
  page?: number;
  limit?: number;
}

/** Paginated result */
export interface PenggunaListResult {
  data: PenggunaItem[];
  total: number;
  page: number;
  limit: number;
}
