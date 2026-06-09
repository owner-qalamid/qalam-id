import { db } from '@qalam/database';
import { guru } from '@qalam/database';
import { eq, sql } from 'drizzle-orm';
import type { NewGuru, Guru } from '@qalam/database';

export async function createGuru(data: NewGuru): Promise<Guru> {
  const result = await db
    .insert(guru)
    .values(data)
    .returning();

  return result[0] as Guru;
}

export async function updateGuru(
  id: string,
  data: Partial<NewGuru>,
): Promise<Guru | null> {
  const result = await db
    .update(guru)
    .set({ ...data, updatedAt: sql`now()` })
    .where(eq(guru.id, id))
    .returning();

  return (result[0] as Guru) ?? null;
}

export async function deleteGuru(id: string): Promise<boolean> {
  const result = await db
    .delete(guru)
    .where(eq(guru.id, id))
    .returning({ id: guru.id });

  return result.length > 0;
}
