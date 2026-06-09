import { db } from '@qalam/database';
import { userLembaga } from '@qalam/database';
import { eq, and } from 'drizzle-orm';
import type { Role } from '@qalam/utils';

/**
 * Update role user di sebuah lembaga.
 * Jika record userLembaga belum ada, akan dibuat (upsert / insert).
 */
export async function updateUserRole(
  userId: string,
  lembagaId: string,
  role: Role,
): Promise<void> {
  const [existing] = await db
    .select()
    .from(userLembaga)
    .where(
      and(
        eq(userLembaga.userId, userId),
        eq(userLembaga.lembagaId, lembagaId),
      ),
    )
    .limit(1);

  if (existing) {
    await db
      .update(userLembaga)
      .set({ role })
      .where(
        and(
          eq(userLembaga.userId, userId),
          eq(userLembaga.lembagaId, lembagaId),
        ),
      );
  } else {
    await db.insert(userLembaga).values({ userId, lembagaId, role });
  }
}

/**
 * Hapus semua relasi userLembaga milik user, lalu user itu sendiri.
 */
export async function deleteUser(userId: string): Promise<void> {
  await db.delete(userLembaga).where(eq(userLembaga.userId, userId));
  const { user } = await import('@qalam/database');
  await db.delete(user).where(eq(user.id, userId));
}
