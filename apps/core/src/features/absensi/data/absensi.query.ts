import { db } from '@qalam/database';
import { absensi, siswa } from '@qalam/database';
import { eq, and, count } from 'drizzle-orm';
import type { Absensi } from '@qalam/database';
import type { AbsensiListResponse } from './absensi.types';

export async function getAbsensiList(
  kelasId: string,
  params?: {
    filters?: { status?: string };
  },
): Promise<Absensi[]> {
  const conditions = [eq(absensi.kelasId, kelasId)];

  if (params?.filters?.status) {
    conditions.push(eq(absensi.status, params.filters.status));
  }

  return (await db
    .select()
    .from(absensi)
    .where(and(...conditions))
    .orderBy(absensi.tanggal)) as Absensi[];
}

export async function getAbsensiByKelasTanggal(
  kelasId: string,
  tanggal: string,
): Promise<AbsensiListResponse> {
  const conditions = [
    eq(absensi.kelasId, kelasId),
    eq(absensi.tanggal, tanggal),
  ];
  const where = and(...conditions);

  const [data, totalResult] = await Promise.all([
    db
      .select({
        id: absensi.id,
        siswaId: absensi.siswaId,
        kelasId: absensi.kelasId,
        tanggal: absensi.tanggal,
        status: absensi.status,
        keterangan: absensi.keterangan,
        createdAt: absensi.createdAt,
        namaSiswa: siswa.nama,
      })
      .from(absensi)
      .innerJoin(siswa, eq(absensi.siswaId, siswa.id))
      .where(where),
    db.select({ count: count() }).from(absensi).where(where),
  ]);

  return {
    data: data as Absensi[],
    total: totalResult[0]?.count ?? 0,
  };
}

export async function getAbsensiCount(kelasId: string): Promise<number> {
  const result = await db
    .select({ count: count() })
    .from(absensi)
    .where(eq(absensi.kelasId, kelasId));

  return result[0]?.count ?? 0;
}
