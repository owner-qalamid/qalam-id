import { db } from '@qalam/database';
import { siswa } from '@qalam/database';
import { eq, sql } from 'drizzle-orm';
import type { NewSiswa, Siswa } from '@qalam/database';

export async function createSiswa(
  data: NewSiswa,
): Promise<Siswa> {
  const result = await db
    .insert(siswa)
    .values(data)
    .returning();

  return result[0] as Siswa;
}

export async function updateSiswa(
  id: string,
  data: Partial<NewSiswa>,
): Promise<Siswa | null> {
  const result = await db
    .update(siswa)
    .set({ ...data, updatedAt: sql`now()` })
    .where(eq(siswa.id, id))
    .returning();

  return (result[0] as Siswa) ?? null;
}

export async function deleteSiswa(
  id: string,
): Promise<boolean> {
  const result = await db
    .delete(siswa)
    .where(eq(siswa.id, id))
    .returning({ id: siswa.id });

  return result.length > 0;
}
