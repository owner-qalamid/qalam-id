import { db } from '@qalam/database';
import { lembaga, unit, userLembaga } from '@qalam/database';
import { eq, like, or, and, sql, count, asc, desc, inArray } from 'drizzle-orm';
import type { LembagaFilter, LembagaListResult, LembagaWithStats, LembagaDetail, LembagaStats } from './lembaga.types';

/**
 * Daftar lembaga — paginated, search by nama/subdomain.
 */
export async function getLembagaList(params?: LembagaFilter): Promise<LembagaListResult> {
  const page = params?.page || 1;
  const limit = params?.limit || 10;
  const offset = (page - 1) * limit;
  const sortBy = params?.sortBy || 'createdAt';
  const sortDir = params?.sortDir || 'desc';

  // Build where clause
  const conditions: ReturnType<typeof eq>[] = [];

  if (params?.search) {
    const keyword = `%${params.search}%`;
    conditions.push(
      or(
        like(lembaga.nama, keyword),
        like(lembaga.subdomain, keyword),
      )!,
    );
  }

  if (params?.tier) {
    conditions.push(eq(lembaga.tier, params.tier));
  }

  const where = conditions.length > 0 ? and(...conditions) : undefined;

  // Get total count
  const [countResult] = await db
    .select({ total: count() })
    .from(lembaga)
    .where(where);

  const total = countResult?.total ?? 0;

  // Get paginated data with unit & user counts
  const sortColumn = sortBy === 'nama'
    ? lembaga.nama
    : sortBy === 'subdomain'
      ? lembaga.subdomain
      : sortBy === 'tier'
        ? lembaga.tier
        : lembaga.createdAt;

  const orderFn = sortDir === 'asc' ? asc : desc;

  const rawData = await db
    .select({
      id: lembaga.id,
      nama: lembaga.nama,
      logo: lembaga.logo,
      alamat: lembaga.alamat,
      kontak: lembaga.kontak,
      config: lembaga.config,
      domainCustom: lembaga.domainCustom,
      subdomain: lembaga.subdomain,
      tier: lembaga.tier,
      createdAt: lembaga.createdAt,
      updatedAt: lembaga.updatedAt,
    })
    .from(lembaga)
    .where(where)
    .orderBy(orderFn(sortColumn))
    .limit(limit)
    .offset(offset);

  // Get counts for each lembaga
  const lembagaIds = rawData.map(l => l.id);

  const unitCounts = lembagaIds.length > 0
    ? await db
        .select({
          lembagaId: unit.lembagaId,
          count: count(),
        })
        .from(unit)
        .where(inArray(unit.lembagaId, lembagaIds))
        .groupBy(unit.lembagaId)
    : [];

  const userCounts = lembagaIds.length > 0
    ? await db
        .select({
          lembagaId: userLembaga.lembagaId,
          count: count(),
        })
        .from(userLembaga)
        .where(inArray(userLembaga.lembagaId, lembagaIds))
        .groupBy(userLembaga.lembagaId)
    : [];

  const unitCountMap = new Map(unitCounts.map(u => [u.lembagaId, u.count]));
  const userCountMap = new Map(userCounts.map(u => [u.lembagaId, u.count]));

  const data: LembagaWithStats[] = rawData.map(l => ({
    ...l,
    totalUnit: unitCountMap.get(l.id) ?? 0,
    totalUser: userCountMap.get(l.id) ?? 0,
  }));

  return {
    data,
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit),
  };
}

/**
 * Detail lembaga by ID — includes units + user count.
 */
export async function getLembagaById(id: string): Promise<LembagaDetail | null> {
  const [lembagaData] = await db
    .select()
    .from(lembaga)
    .where(eq(lembaga.id, id))
    .limit(1);

  if (!lembagaData) return null;

  const unitsData = await db
    .select()
    .from(unit)
    .where(eq(unit.lembagaId, id));

  const [userCountResult] = await db
    .select({ count: count() })
    .from(userLembaga)
    .where(eq(userLembaga.lembagaId, id));

  return {
    ...lembagaData,
    units: unitsData,
    totalUser: userCountResult?.count ?? 0,
    totalGuru: 0,
    totalSiswa: 0,
  };
}

/**
 * Statistik lembaga: total by tier, total active, count by month.
 */
export async function getLembagaStats(): Promise<LembagaStats> {
  const [totalByTier] = await db
    .select({
      tier: lembaga.tier,
      count: count(),
    })
    .from(lembaga)
    .groupBy(lembaga.tier);

  const starter = totalByTier?.tier === 'starter' ? Number(totalByTier.count) : 0;
  const premium = totalByTier?.tier === 'premium' ? Number(totalByTier.count) : 0;

  const [totalResult] = await db
    .select({ count: count() })
    .from(lembaga);
  const total = totalResult?.count ?? 0;

  const [activeResult] = await db
    .select({ count: count() })
    .from(lembaga);
  const totalActive = activeResult?.count ?? 0;

  // Count by month — last 12 months
  const byMonth = await db
    .select({
      bulan: sql<string>`to_char(${lembaga.createdAt}, 'YYYY-MM')`,
      count: count(),
    })
    .from(lembaga)
    .where(
      sql`${lembaga.createdAt} >= now() - interval '12 months'`,
    )
    .groupBy(sql`1`)
    .orderBy(sql`1`);

  // New this month
  const [newThisMonthResult] = await db
    .select({ count: count() })
    .from(lembaga)
    .where(
      sql`${lembaga.createdAt} >= date_trunc('month', now())`,
    );

  return {
    total,
    starter,
    premium,
    totalActive,
    newThisMonth: newThisMonthResult?.count ?? 0,
    byMonth: byMonth.map(b => ({ bulan: b.bulan, count: Number(b.count) })),
  };
}

/**
 * Daftar unit per lembaga.
 */
export async function getLembagaUnits(lembagaId: string) {
  return db
    .select()
    .from(unit)
    .where(eq(unit.lembagaId, lembagaId))
    .orderBy(unit.createdAt);
}