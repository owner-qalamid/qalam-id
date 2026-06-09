import { z } from 'zod';
import { namaSchema } from '@qalam/utils';

export const guruFormSchema = z.object({
  nama: namaSchema,
  mataPelajaran: z.string().optional().or(z.literal('')),
});

export type GuruFormValues = z.infer<typeof guruFormSchema>;
