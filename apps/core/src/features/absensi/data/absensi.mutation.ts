import { db } from '@qalam/database';
import { absensi } from '@qalam/database';
import { eq, and, sql } from 'drizzle-orm';
import type { Absensi } from '@qalam/database';

export async function createAbsensi(data: {
  siswaId: string;
  kelasId: string;
  tanggal: string;
  status: string;
  keterangan?: string | null;
}): Promise<Absensi> {
  const result = await db.insert(absensi).values(data).returning();
  return result[0] as Absensi;
}

export async function updateAbsensi(
  id: string,
  data: {
    status?: string;
    keterangan?: string | null;
  },
): Promise<Absensi | null> {
  const result = await db
    .update(absensi)
    .set(data)
    .where(eq(absensi.id, id))
    .returning();

  return (result[0] as Absensi) ?? null;
}

export async function createBulkAbsensi(
  siswaIds: string[],
  kelasId: string,
  tanggal: string,
  statuses: ('hadir' | 'sakit' | 'izin' | 'alpha')[],
): Promise<Absensi[]> {
  // Delete existing entries for this kelas+tanggal first
  await db
    .delete(absensi)
    .where(
      and(eq(absensi.kelasId, kelasId), eq(absensi.tanggal, tanggal)),
    );

  // Insert new entries
  const values = siswaIds.map((siswaId, index) => ({
    siswaId,
    kelasId,
    tanggal,
    status: statuses[index] || 'hadir',
  }));

  const result = await db.insert(absensi).values(values).returning();
  return result as Absensi[];
}
