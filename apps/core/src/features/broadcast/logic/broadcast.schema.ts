import { z } from 'zod';

export const broadcastSchema = z.object({
  unitId: z.string().uuid({ message: 'Pilih unit' }),
  judul: z
    .string()
    .min(3, 'Judul minimal 3 karakter')
    .max(255, 'Judul maksimal 255 karakter'),
  isi: z
    .string()
    .min(10, 'Isi broadcast minimal 10 karakter'),
  targetRole: z.enum(['ortu', 'guru', 'semua'], {
    required_error: 'Pilih target penerima',
  }),
});

export type BroadcastSchema = z.infer<typeof broadcastSchema>;

export const pengumumanSchema = z.object({
  unitId: z.string().uuid({ message: 'Pilih unit' }),
  judul: z
    .string()
    .min(3, 'Judul minimal 3 karakter')
    .max(255, 'Judul maksimal 255 karakter'),
  isi: z
    .string()
    .min(10, 'Isi pengumuman minimal 10 karakter'),
});

export type PengumumanSchema = z.infer<typeof pengumumanSchema>;
