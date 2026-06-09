import { db } from '@qalam/database';
import { user, ortuSiswa, siswa } from '@qalam/database';
import { eq, ilike, and, count, or, sql } from 'drizzle-orm';
import type {
  OrtuWithRelations,
  OrtuListResponse,
  OrtuAnak,
} from './ortu.types';
import type { User } from '@qalam/database';

export async function getOrtuList(
  unitId: string,
  params?: {
    page?: number;
    pageSize?: number;
    search?: string;
  },
): Promise<OrtuListResponse> {
  const page = params?.page ?? 1;
  const pageSize = params?.pageSize ?? 10;
  const offset = (page - 1) * pageSize;

  // Get user IDs that are linked as ortu to siswa in this unit
  const ortuUserIds = await db
    .select({ ortuUserId: ortuSiswa.ortuUserId })
    .from(ortuSiswa)
    .innerJoin(siswa, eq(ortuSiswa.siswaId, siswa.id))
    .where(eq(siswa.unitId, unitId));

  const userIds = [...new Set(ortuUserIds.map((r) => r.ortuUserId))];

  if (userIds.length === 0) {
    return { data: [], total: 0, page, pageSize };
  }

  let conditions = [sql`${user.id} = ANY(${sql.raw(`ARRAY['${userIds.join("','")}']`)}::uuid[])`];

  if (params?.search) {
    conditions.push(
      or(
        ilike(user.nama, `%${params.search}%`),
        ilike(user.email, `%${params.search}%`),
      )!,
    );
  }

  const where = conditions.length > 0 ? and(...conditions) : undefined;

  const [dataResult, totalResult] = await Promise.all([
    db
      .select()
      .from(user)
      .where(where)
      .limit(pageSize)
      .offset(offset)
      .orderBy(user.nama),
    db.select({ count: count() }).from(user).where(where),
  ]);

  // Enrich with anak count
  const data: OrtuWithRelations[] = await Promise.all(
    (dataResult as User[]).map(async (ortu) => {
      const anakList = await db
        .select({
          siswaId: ortuSiswa.siswaId,
          nama: siswa.nama,
          nis: siswa.nis,
          hubungan: ortuSiswa.hubungan,
        })
        .from(ortuSiswa)
        .innerJoin(siswa, eq(ortuSiswa.siswaId, siswa.id))
        .where(
          and(
            eq(ortuSiswa.ortuUserId, ortu.id),
            eq(siswa.unitId, unitId),
          ),
        );

      return {
        ...ortu,
        jumlahAnak: anakList.length,
        anakList,
      };
    }),
  );

  return {
    data,
    total: totalResult[0]?.count ?? 0,
    page,
    pageSize,
  };
}

export async function getOrtuById(
  id: string,
): Promise<OrtuWithRelations | null> {
  const result = await db
    .select()
    .from(user)
    .where(eq(user.id, id))
    .limit(1);

  const ortu = result[0] as User | undefined;
  if (!ortu) return null;

  const anakList = await db
    .select({
      siswaId: ortuSiswa.siswaId,
      nama: siswa.nama,
      nis: siswa.nis,
      hubungan: ortuSiswa.hubungan,
    })
    .from(ortuSiswa)
    .innerJoin(siswa, eq(ortuSiswa.siswaId, siswa.id))
    .where(eq(ortuSiswa.ortuUserId, id));

  return {
    ...ortu,
    jumlahAnak: anakList.length,
    anakList,
  };
}

export async function searchOrtu(
  query: string,
): Promise<User[]> {
  const conditions = or(
    ilike(user.nama, `%${query}%`),
    ilike(user.email, `%${query}%`),
  );

  return (await db
    .select()
    .from(user)
    .where(conditions)
    .limit(20)) as User[];
}

export async function getAnakByOrtu(
  ortuUserId: string,
): Promise<OrtuAnak[]> {
  return (await db
    .select({
      siswaId: ortuSiswa.siswaId,
      nama: siswa.nama,
      nis: siswa.nis,
      hubungan: ortuSiswa.hubungan,
    })
    .from(ortuSiswa)
    .innerJoin(siswa, eq(ortuSiswa.siswaId, siswa.id))
    .where(eq(ortuSiswa.ortuUserId, ortuUserId))) as OrtuAnak[];
}
