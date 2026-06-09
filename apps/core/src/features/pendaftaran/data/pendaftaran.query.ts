import { db } from '@qalam/database';
import { pendaftaran, unit } from '@qalam/database';
import { eq, ilike, and, count, or, desc, sql } from 'drizzle-orm';
import type {
  PendaftaranWithUnit,
  PendaftaranListResponse,
  PendaftaranFilterParams,
} from './pendaftaran.types';
import type { Pendaftaran } from '@qalam/database';

export async function getPendaftaranList(
  lembagaId: string,
  params?: {
    page?: number;
    pageSize?: number;
    filters?: PendaftaranFilterParams;
  },
): Promise<PendaftaranListResponse> {
  const page = params?.page ?? 1;
  const pageSize = params?.pageSize ?? 10;
  const offset = (page - 1) * pageSize;

  const conditions = [eq(pendaftaran.lembagaId, lembagaId)];

  if (params?.filters?.status) {
    conditions.push(eq(pendaftaran.status, params.filters.status));
  }
  if (params?.filters?.unitId) {
    conditions.push(eq(pendaftaran.unitId, params.filters.unitId));
  }
  if (params?.filters?.search) {
    // Search in calonSiswaData - use raw since jsonb
    conditions.push(
      or(
        ilike(
          sql`"pendaftaran"."calon_siswa_data"->>'nama'`,
          `%${params.filters.search}%`,
        ),
      )!,
    );
  }

  const where = and(...conditions);

  const [data, totalResult] = await Promise.all([
    db
      .select({
        id: pendaftaran.id,
        lembagaId: pendaftaran.lembagaId,
        unitId: pendaftaran.unitId,
        ortuUserId: pendaftaran.ortuUserId,
        calonSiswaData: pendaftaran.calonSiswaData,
        status: pendaftaran.status,
        createdAt: pendaftaran.createdAt,
        updatedAt: pendaftaran.updatedAt,
        unitNama: unit.nama,
      })
      .from(pendaftaran)
      .leftJoin(unit, eq(pendaftaran.unitId, unit.id))
      .where(where)
      .limit(pageSize)
      .offset(offset)
      .orderBy(desc(pendaftaran.createdAt)),
    db.select({ count: count() }).from(pendaftaran).where(where),
  ]);

  return {
    data: data as PendaftaranWithUnit[],
    total: totalResult[0]?.count ?? 0,
    page,
    pageSize,
  };
}

export async function getPendaftaranById(
  id: string,
): Promise<PendaftaranWithUnit | null> {
  const result = await db
    .select({
      id: pendaftaran.id,
      lembagaId: pendaftaran.lembagaId,
      unitId: pendaftaran.unitId,
      ortuUserId: pendaftaran.ortuUserId,
      calonSiswaData: pendaftaran.calonSiswaData,
      status: pendaftaran.status,
      createdAt: pendaftaran.createdAt,
      updatedAt: pendaftaran.updatedAt,
      unitNama: unit.nama,
    })
    .from(pendaftaran)
    .leftJoin(unit, eq(pendaftaran.unitId, unit.id))
    .where(eq(pendaftaran.id, id))
    .limit(1);

  return (result[0] as PendaftaranWithUnit) ?? null;
}

export async function getPendaftaranCount(
  lembagaId: string,
  status?: string,
): Promise<number> {
  const conditions = [eq(pendaftaran.lembagaId, lembagaId)];
  if (status) {
    conditions.push(eq(pendaftaran.status, status));
  }

  const result = await db
    .select({ count: count() })
    .from(pendaftaran)
    .where(and(...conditions));

  return result[0]?.count ?? 0;
}
