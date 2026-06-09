import { z } from 'zod';
import { namaSchema } from '@qalam/utils';

export const kelasFormSchema = z.object({
  nama: namaSchema,
  tahunAjar: z.string().min(1, 'Tahun ajar wajib diisi'),
  waliKelasGuruId: z.string().optional().or(z.literal('')),
});

export type KelasFormValues = z.infer<typeof kelasFormSchema>;
