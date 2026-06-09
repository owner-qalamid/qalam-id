import { z } from 'zod';
import { namaSchema } from '@qalam/utils';

export const pendaftaranFormSchema = z.object({
  nama: namaSchema,
  tanggalLahir: z.string().optional().or(z.literal('')),
  jenisKelamin: z.enum(['L', 'P']).optional(),
  alamat: z.string().optional().or(z.literal('')),
  asalSekolah: z.string().optional().or(z.literal('')),
  unitId: z.string().optional().or(z.literal('')),
});

export const pendaftaranPublicSchema = z.object({
  nama: namaSchema,
  tanggalLahir: z.string().min(1, 'Tanggal lahir wajib diisi'),
  jenisKelamin: z.enum(['L', 'P'], {
    required_error: 'Jenis kelamin wajib dipilih',
  }),
  alamat: z.string().min(1, 'Alamat wajib diisi'),
  asalSekolah: z.string().optional().or(z.literal('')),
  unitId: z.string().min(1, 'Unit/Pilihan program wajib dipilih'),
  kontakOrtuNamaAyah: z.string().optional().or(z.literal('')),
  kontakOrtuNamaIbu: z.string().optional().or(z.literal('')),
  kontakOrtuTelepon: z.string().min(1, 'Nomor telepon orang tua wajib diisi'),
  kontakOrtuEmail: z.string().email('Format email tidak valid').optional().or(z.literal('')),
});

export type PendaftaranFormValues = z.infer<typeof pendaftaranFormSchema>;
export type PendaftaranPublicValues = z.infer<typeof pendaftaranPublicSchema>;
