import { z } from 'zod';

export const donasiSchema = z.object({
  unitId: z.string().uuid().optional().or(z.literal('')),
  donaturUserId: z.string().uuid().optional().or(z.literal('')),
  jumlah: z
    .number({ required_error: 'Masukkan jumlah donasi' })
    .int()
    .positive('Jumlah harus lebih dari 0'),
  tanggal: z.string().min(1, 'Pilih tanggal donasi'),
  keterangan: z.string().max(500, 'Keterangan maksimal 500 karakter').optional().or(z.literal('')),
});

export type DonasiSchema = z.infer<typeof donasiSchema>;
