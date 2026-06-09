import { z } from 'zod';
import { ROLES } from '@qalam/utils';

export const roleSchema = z.enum(ROLES);

export const updateUserRoleSchema = z.object({
  lembagaId: z.string().uuid(),
  role: roleSchema,
});

export type UpdateUserRoleInput = z.infer<typeof updateUserRoleSchema>;
