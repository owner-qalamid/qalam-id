import { db } from '@qalam/database';
import { lembaga, unit } from '@qalam/database';
import { eq } from 'drizzle-orm';
import type { CreateLembagaPayload, UpdateLembagaPayload, CreateUnitPayload, UpdateUnitPayload } from './lembaga.types';

/**
 * Buat lembaga baru.
 */
export async function createLembaga(data: CreateLembagaPayload) {
  const [result] = await db
    .insert(lembaga)
    .values({
      nama: data.nama,
      subdomain: data.subdomain,
      alamat: data.alamat,
      kontak: data.kontak as any,
      tier: (data.tier || 'starter') as any,
    })
    .returning();

  return result;
}

/**
 * Update informasi lembaga.
 */
export async function updateLembaga(id: string, data: UpdateLembagaPayload) {
  const [result] = await db
    .update(lembaga)
    .set({
      ...data,
      kontak: data.kontak as any,
      updatedAt: new Date(),
    })
    .where(eq(lembaga.id, id))
    .returning();

  return result;
}

/**
 * Ubah tier lembaga (starter ↔ premium).
 */
export async function updateLembagaTier(id: string, tier: 'starter' | 'premium') {
  const [result] = await db
    .update(lembaga)
    .set({ tier: tier as any, updatedAt: new Date() })
    .where(eq(lembaga.id, id))
    .returning();

  return result;
}

/**
 * Hapus lembaga (hard delete — lembaga & relasi).
 */
export async function deleteLembaga(id: string) {
  // Delete related units first
  await db.delete(unit).where(eq(unit.lembagaId, id));

  const [result] = await db
    .delete(lembaga)
    .where(eq(lembaga.id, id))
    .returning();

  return result;
}

/**
 * Buat unit baru di bawah lembaga.
 */
export async function createUnit(lembagaId: string, data: CreateUnitPayload) {
  const [result] = await db
    .insert(unit)
    .values({
      lembagaId,
      nama: data.nama,
      type: data.type,
      alamat: data.alamat,
      kontak: data.kontak as any,
    })
    .returning();

  return result;
}

/**
 * Update data unit.
 */
export async function updateUnit(id: string, data: UpdateUnitPayload) {
  const [result] = await db
    .update(unit)
    .set({
      ...data,
      kontak: data.kontak as any,
      updatedAt: new Date(),
    })
    .where(eq(unit.id, id))
    .returning();

  return result;
}

/**
 * Hapus unit.
 */
export async function deleteUnit(id: string) {
  const [result] = await db
    .delete(unit)
    .where(eq(unit.id, id))
    .returning();

  return result;
}
