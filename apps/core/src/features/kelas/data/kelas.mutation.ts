import { db } from '@qalam/database';
import { kelas } from '@qalam/database';
import { eq, sql } from 'drizzle-orm';
import type { NewKelas, Kelas } from '@qalam/database';

export async function createKelas(data: NewKelas): Promise<Kelas> {
  const result = await db
    .insert(kelas)
    .values(data)
    .returning();

  return result[0] as Kelas;
}

export async function updateKelas(
  id: string,
  data: Partial<NewKelas>,
): Promise<Kelas | null> {
  const result = await db
    .update(kelas)
    .set({ ...data, updatedAt: sql`now()` })
    .where(eq(kelas.id, id))
    .returning();

  return (result[0] as Kelas) ?? null;
}

export async function deleteKelas(id: string): Promise<boolean> {
  const result = await db
    .delete(kelas)
    .where(eq(kelas.id, id))
    .returning({ id: kelas.id });

  return result.length > 0;
}
