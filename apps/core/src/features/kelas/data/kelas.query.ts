import { db } from '@qalam/database';
import { kelas, guru } from '@qalam/database';
import { eq, ilike, and, count, asc, desc, sql } from 'drizzle-orm';
import type { KelasFilterParams, KelasSortParams, KelasListResponse } from './kelas.types';
import type { Kelas } from '@qalam/database';

export async function getKelasList(
  unitId: string,
  params?: {
    page?: number;
    pageSize?: number;
    filters?: KelasFilterParams;
    sort?: KelasSortParams;
  },
): Promise<KelasListResponse> {
  const page = params?.page ?? 1;
  const pageSize = params?.pageSize ?? 10;
  const offset = (page - 1) * pageSize;

  const conditions = [eq(kelas.unitId, unitId)];

  if (params?.filters?.search) {
    conditions.push(
      ilike(kelas.nama, `%${params.filters.search}%`),
    );
  }
  if (params?.filters?.tahunAjar) {
    conditions.push(eq(kelas.tahunAjar, params.filters.tahunAjar));
  }

  const where = and(...conditions);

  const [data, totalResult] = await Promise.all([
    db
      .select()
      .from(kelas)
      .where(where)
      .limit(pageSize)
      .offset(offset)
      .orderBy(
        params?.sort
          ? params.sort.direction === 'asc'
            ? asc(kelas[params.sort.field])
            : desc(kelas[params.sort.field])
          : desc(kelas.createdAt),
      ),
    db.select({ count: count() }).from(kelas).where(where),
  ]);

  return {
    data: data as Kelas[],
    total: totalResult[0]?.count ?? 0,
    page,
    pageSize,
  };
}

export async function getKelasById(id: string): Promise<Kelas | null> {
  const result = await db
    .select()
    .from(kelas)
    .where(eq(kelas.id, id))
    .limit(1);

  return (result[0] as Kelas) ?? null;
}

export async function getKelasCount(unitId: string): Promise<number> {
  const result = await db
    .select({ count: count() })
    .from(kelas)
    .where(eq(kelas.unitId, unitId));

  return result[0]?.count ?? 0;
}

export async function getKelasByUnit(unitId: string): Promise<Kelas[]> {
  const result = await db
    .select()
    .from(kelas)
    .where(eq(kelas.unitId, unitId))
    .orderBy(asc(kelas.nama));

  return result as Kelas[];
}
