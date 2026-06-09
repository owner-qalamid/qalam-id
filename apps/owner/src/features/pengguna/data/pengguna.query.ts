import { db } from '@qalam/database';
import { user, userLembaga, lembaga } from '@qalam/database';
import { eq, like, or, asc, desc, sql, count } from 'drizzle-orm';
import type { Role } from '@qalam/utils';
import type {
  PenggunaItem,
  PenggunaDetail,
  PenggunaStats,
  PenggunaListParams,
  PenggunaListResult,
  PenggunaRole,
} from './pengguna.types';

/**
 * Ambil daftar pengguna dengan pencarian dan pagination.
 */
export async function getUserList(
  params: PenggunaListParams = {},
): Promise<PenggunaListResult> {
  const { search, page = 1, limit = 20 } = params;
  const offset = (page - 1) * limit;

  const whereClause = search
    ? or(
        like(user.nama, `%${search}%`),
        like(user.email, `%${search}%`),
      )
    : undefined;

  const [{ total }] = await db
    .select({ total: count() })
    .from(user)
    .where(whereClause);

  const rows = await db
    .select({
      id: user.id,
      nama: user.nama,
      email: user.email,
      phone: user.phone,
      avatarUrl: user.avatarUrl,
      createdAt: user.createdAt,
    })
    .from(user)
    .where(whereClause)
    .orderBy(desc(user.createdAt))
    .limit(limit)
    .offset(offset);

  return {
    data: rows as unknown as PenggunaItem[],
    total,
    page,
    limit,
  };
}

/**
 * Ambil detail satu pengguna beserta roles di setiap lembaga.
 */
export async function getUserById(id: string): Promise<PenggunaDetail | null> {
  const [userRow] = await db
    .select({
      id: user.id,
      nama: user.nama,
      email: user.email,
      phone: user.phone,
      avatarUrl: user.avatarUrl,
      createdAt: user.createdAt,
    })
    .from(user)
    .where(eq(user.id, id))
    .limit(1);

  if (!userRow) return null;

  const roleRows = await db
    .select({
      lembagaId: lembaga.id,
      lembagaNama: lembaga.nama,
      role: userLembaga.role,
    })
    .from(userLembaga)
    .innerJoin(lembaga, eq(userLembaga.lembagaId, lembaga.id))
    .where(eq(userLembaga.userId, id));

  return {
    ...userRow,
    roles: roleRows as PenggunaRole[],
  };
}

/**
 * Statistik ringkas pengguna.
 */
export async function getUserStats(): Promise<PenggunaStats> {
  const [{ total }] = await db
    .select({ total: count() })
    .from(user);

  const roleCounts = await db
    .select({
      role: userLembaga.role,
      count: count(),
    })
    .from(userLembaga)
    .groupBy(userLembaga.role);

  const byRole = {} as Record<Role, number>;
  const roles: Role[] = [
    'owner', 'admin_lembaga', 'admin_unit',
    'guru', 'ortu', 'donatur', 'siswa',
  ];
  for (const r of roles) {
    byRole[r] = 0;
  }
  for (const rc of roleCounts) {
    if (rc.role in byRole) {
      byRole[rc.role as Role] = rc.count;
    }
  }

  return { total, byRole };
}
