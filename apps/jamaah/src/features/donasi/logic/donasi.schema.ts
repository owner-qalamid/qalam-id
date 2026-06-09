import { z } from 'zod';

export const donasiSchema = z.object({
  jumlah: z
    .number({ message: 'Jumlah donasi wajib diisi' })
    .min(1000, 'Minimal donasi Rp1.000'),
  tanggal: z
    .string()
    .min(1, 'Tanggal wajib diisi'),
  keterangan: z.string().optional(),
  unitId: z.string().optional(),
});

export type DonasiFormValues = z.infer<typeof donasiSchema>;
