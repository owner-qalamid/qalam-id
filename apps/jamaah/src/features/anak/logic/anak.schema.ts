import { z } from 'zod';

// Anak module is read-only — minimal schema placeholder.
// Schemas for filtering/searching could go here if needed.

export const anakFilterSchema = z.object({
  status: z.string().optional(),
  unitId: z.string().optional(),
});

export type AnakFilterInput = z.infer<typeof anakFilterSchema>;
