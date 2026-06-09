import { z } from 'zod';
import { namaSchema, nisSchema } from '@qalam/utils';

export const siswaFormSchema = z.object({
  nama: namaSchema,
  nis: nisSchema.optional().or(z.literal('')),
  tanggalLahir: z.string().optional().or(z.literal('')),
  jenisKelamin: z.enum(['L', 'P']).optional(),
  status: z.enum(['aktif', 'alumni', 'keluar', 'lulus']).default('aktif'),
});

export type SiswaFormValues = z.infer<typeof siswaFormSchema>;
