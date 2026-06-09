import { z } from 'zod';

export const tagihanSchema = z.object({
  siswaId: z.string().uuid('Pilih siswa'),
  bulan: z
    .number({ required_error: 'Pilih bulan' })
    .int()
    .min(1, 'Bulan tidak valid')
    .max(12, 'Bulan tidak valid'),
  tahun: z
    .number({ required_error: 'Pilih tahun' })
    .int()
    .min(2020, 'Tahun tidak valid')
    .max(2099, 'Tahun tidak valid'),
  jumlah: z
    .number({ required_error: 'Masukkan jumlah' })
    .int()
    .positive('Jumlah harus lebih dari 0'),
  jenis: z.enum(['spp', 'gedung', 'daftar_ulang', 'ekstra', 'lainnya'], {
    required_error: 'Pilih jenis tagihan',
  }),
});

export type TagihanSchema = z.infer<typeof tagihanSchema>;

export const pembayaranSchema = z.object({
  tagihanId: z.string().uuid(),
  tanggal: z.string().min(1, 'Pilih tanggal pembayaran'),
  jumlah: z
    .number({ required_error: 'Masukkan jumlah' })
    .int()
    .positive('Jumlah harus lebih dari 0'),
  metode: z.enum(['tunai', 'transfer', 'qris', 'edc'], {
    required_error: 'Pilih metode pembayaran',
  }),
  buktiUrl: z.string().url('URL tidak valid').optional().or(z.literal('')),
});

export type PembayaranSchema = z.infer<typeof pembayaranSchema>;
