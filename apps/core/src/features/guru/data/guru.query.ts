import { db } from '@qalam/database';
import { guru } from '@qalam/database';
import { eq, ilike, and, count, asc, desc } from 'drizzle-orm';
import type { GuruFilterParams, GuruSortParams, GuruListResponse } from './guru.types';
import type { Guru } from '@qalam/database';

export async function getGuruList(
  unitId: string,
  params?: {
    page?: number;
    pageSize?: number;
    filters?: GuruFilterParams;
    sort?: GuruSortParams;
  },
): Promise<GuruListResponse> {
  const page = params?.page ?? 1;
  const pageSize = params?.pageSize ?? 10;
  const offset = (page - 1) * pageSize;

  const conditions = [eq(guru.unitId, unitId)];

  if (params?.filters?.search) {
    conditions.push(
      ilike(guru.nama, `%${params.filters.search}%`),
    );
  }
  if (params?.filters?.mataPelajaran) {
    conditions.push(
      eq(guru.mataPelajaran, params.filters.mataPelajaran),
    );
  }

  const where = and(...conditions);

  const [data, totalResult] = await Promise.all([
    db
      .select()
      .from(guru)
      .where(where)
      .limit(pageSize)
      .offset(offset)
      .orderBy(
        params?.sort
          ? params.sort.direction === 'asc'
            ? asc(guru[params.sort.field])
            : desc(guru[params.sort.field])
          : desc(guru.createdAt),
      ),
    db.select({ count: count() }).from(guru).where(where),
  ]);

  return {
    data: data as Guru[],
    total: totalResult[0]?.count ?? 0,
    page,
    pageSize,
  };
}

export async function getGuruById(id: string): Promise<Guru | null> {
  const result = await db
    .select()
    .from(guru)
    .where(eq(guru.id, id))
    .limit(1);

  return (result[0] as Guru) ?? null;
}

export async function getGuruCount(unitId: string): Promise<number> {
  const result = await db
    .select({ count: count() })
    .from(guru)
    .where(eq(guru.unitId, unitId));

  return result[0]?.count ?? 0;
}
