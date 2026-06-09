import { z } from 'zod';
import { namaSchema, emailSchema, phoneSchema } from '@qalam/utils';

export const ortuFormSchema = z.object({
  nama: namaSchema,
  email: emailSchema,
  phone: phoneSchema.optional().or(z.literal('')),
});

export const ortuLinkSchema = z.object({
  ortuUserId: z.string().min(1, 'Orang tua wajib dipilih'),
  siswaId: z.string().min(1, 'Siswa wajib dipilih'),
  hubungan: z.enum(['ayah', 'ibu', 'wali']),
});

export type OrtuFormValues = z.infer<typeof ortuFormSchema>;
export type OrtuLinkValues = z.infer<typeof ortuLinkSchema>;
