import { db } from '@qalam/database';
import { siswa } from '@qalam/database';
import { eq, ilike, and, count, asc, desc } from 'drizzle-orm';
import type {
  SiswaFilterParams,
  SiswaSortParams,
  SiswaListResponse,
} from './siswa.types';
import type { Siswa } from '@qalam/database';

export async function getSiswaList(
  unitId: string,
  params?: {
    page?: number;
    pageSize?: number;
    filters?: SiswaFilterParams;
    sort?: SiswaSortParams;
  },
): Promise<SiswaListResponse> {
  const page = params?.page ?? 1;
  const pageSize = params?.pageSize ?? 10;
  const offset = (page - 1) * pageSize;

  const conditions = [eq(siswa.unitId, unitId)];

  if (params?.filters?.search) {
    conditions.push(
      ilike(siswa.nama, `%${params.filters.search}%`),
    );
  }
  if (params?.filters?.status) {
    conditions.push(eq(siswa.status, params.filters.status));
  }
  if (params?.filters?.jenisKelamin) {
    conditions.push(
      eq(siswa.jenisKelamin, params.filters.jenisKelamin),
    );
  }

  const where = and(...conditions);

  const [data, totalResult] = await Promise.all([
    db
      .select()
      .from(siswa)
      .where(where)
      .limit(pageSize)
      .offset(offset)
      .orderBy(
        params?.sort
          ? params.sort.direction === 'asc'
            ? asc(siswa[params.sort.field])
            : desc(siswa[params.sort.field])
          : desc(siswa.createdAt),
      ),
    db.select({ count: count() }).from(siswa).where(where),
  ]);

  return {
    data: data as Siswa[],
    total: totalResult[0]?.count ?? 0,
    page,
    pageSize,
  };
}

export async function getSiswaById(
  id: string,
): Promise<Siswa | null> {
  const result = await db
    .select()
    .from(siswa)
    .where(eq(siswa.id, id))
    .limit(1);

  return (result[0] as Siswa) ?? null;
}

export async function getSiswaCount(
  unitId: string,
): Promise<number> {
  const result = await db
    .select({ count: count() })
    .from(siswa)
    .where(eq(siswa.unitId, unitId));

  return result[0]?.count ?? 0;
}
