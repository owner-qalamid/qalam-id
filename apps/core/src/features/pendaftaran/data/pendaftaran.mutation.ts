import { db } from '@qalam/database';
import { pendaftaran, siswa } from '@qalam/database';
import { eq, sql } from 'drizzle-orm';
import type { Pendaftaran } from '@qalam/database';
import type { CreatePendaftaranInput, UpdatePendaftaranStatusInput } from './pendaftaran.types';

export async function createPendaftaran(
  data: CreatePendaftaranInput,
): Promise<Pendaftaran> {
  const result = await db
    .insert(pendaftaran)
    .values({
      lembagaId: data.lembagaId,
      unitId: data.unitId || null,
      calonSiswaData: data.calonSiswaData,
      status: 'pending',
    })
    .returning();

  return result[0] as Pendaftaran;
}

export async function updatePendaftaranStatus(
  input: UpdatePendaftaranStatusInput,
): Promise<Pendaftaran | null> {
  const result = await db
    .update(pendaftaran)
    .set({
      status: input.status,
      updatedAt: sql`now()`,
    })
    .where(eq(pendaftaran.id, input.id))
    .returning();

  return (result[0] as Pendaftaran) ?? null;
}

export async function konfirmasiPendaftaran(
  id: string,
  unitId: string,
): Promise<{ pendaftaran: Pendaftaran; siswa: typeof siswa.$inferSelect } | null> {
  // Get pendaftaran data
  const pendaftaranData = await db
    .select()
    .from(pendaftaran)
    .where(eq(pendaftaran.id, id))
    .limit(1);

  if (!pendaftaranData[0]) return null;
  const p = pendaftaranData[0] as Pendaftaran;

  if (p.status !== 'pending') return null;

  // Create siswa from calonSiswaData
  const calonData = p.calonSiswaData as {
    nama: string;
    tanggalLahir?: string;
    jenisKelamin?: string;
    alamat?: string;
    asalSekolah?: string;
  };

  const newSiswa = await db
    .insert(siswa)
    .values({
      unitId,
      nama: calonData.nama,
      tanggalLahir: calonData.tanggalLahir || null,
      jenisKelamin: calonData.jenisKelamin || null,
      status: 'aktif',
    })
    .returning();

  // Update pendaftaran status
  const updatedPendaftaran = await db
    .update(pendaftaran)
    .set({
      status: 'diterima',
      updatedAt: sql`now()`,
    })
    .where(eq(pendaftaran.id, id))
    .returning();

  return {
    pendaftaran: updatedPendaftaran[0] as Pendaftaran,
    siswa: newSiswa[0] as typeof siswa.$inferSelect,
  };
}
