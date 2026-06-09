import { z } from 'zod';

export const bayarTagihanSchema = z.object({
  jumlah: z.coerce
    .number('Jumlah pembayaran harus berupa angka')
    .min(1000, 'Minimal pembayaran Rp1.000'),
  metode: z.enum(['tunai', 'transfer', 'qris', 'edc'], 'Pilih metode pembayaran'),
  tanggal: z.string('Tanggal pembayaran harus diisi'),
  buktiUrl: z.string('URL tidak valid').url('URL bukti tidak valid').optional().or(z.literal('')),
});

export type BayarTagihanInput = z.infer<typeof bayarTagihanSchema>;
