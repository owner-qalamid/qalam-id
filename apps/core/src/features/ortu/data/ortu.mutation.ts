import { db } from '@qalam/database';
import { user, ortuSiswa } from '@qalam/database';
import { eq, and } from 'drizzle-orm';
import type { User } from '@qalam/database';
import type { CreateOrtuInput, LinkOrtuToSiswaInput } from './ortu.types';

export async function createOrtu(
  data: CreateOrtuInput,
): Promise<User> {
  const result = await db
    .insert(user)
    .values({
      email: data.email,
      nama: data.nama,
      phone: data.phone || null,
    })
    .returning();

  return result[0] as User;
}

export async function updateOrtu(
  id: string,
  data: Partial<CreateOrtuInput>,
): Promise<User | null> {
  const result = await db
    .update(user)
    .set(data)
    .where(eq(user.id, id))
    .returning();

  return (result[0] as User) ?? null;
}

export async function linkOrtuToSiswa(
  input: LinkOrtuToSiswaInput,
): Promise<boolean> {
  const result = await db
    .insert(ortuSiswa)
    .values({
      ortuUserId: input.ortuUserId,
      siswaId: input.siswaId,
      hubungan: input.hubungan,
    })
    .returning({ ortuUserId: ortuSiswa.ortuUserId });

  return result.length > 0;
}

export async function unlinkOrtuFromSiswa(
  ortuUserId: string,
  siswaId: string,
): Promise<boolean> {
  const result = await db
    .delete(ortuSiswa)
    .where(
      and(
        eq(ortuSiswa.ortuUserId, ortuUserId),
        eq(ortuSiswa.siswaId, siswaId),
      ),
    )
    .returning({ ortuUserId: ortuSiswa.ortuUserId });

  return result.length > 0;
}
