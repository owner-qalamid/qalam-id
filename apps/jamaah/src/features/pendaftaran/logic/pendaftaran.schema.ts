import { z } from 'zod';

export const pendaftaranSchema = z.object({
  // Calon Siswa
  nama: z
    .string()
    .min(2, 'Nama minimal 2 karakter')
    .max(255, 'Nama maksimal 255 karakter'),
  tanggalLahir: z
    .string()
    .min(1, 'Tanggal lahir wajib diisi'),
  jenisKelamin: z
    .string()
    .min(1, 'Jenis kelamin wajib dipilih'),
  alamat: z
    .string()
    .min(5, 'Alamat minimal 5 karakter'),
  asalSekolah: z
    .string()
    .optional(),
  // Unit
  unitId: z
    .string()
    .min(1, 'Pilih unit tujuan'),
  // Orang Tua
  namaOrtu: z
    .string()
    .min(2, 'Nama orang tua minimal 2 karakter'),
  kontakOrtuEmail: z
    .string()
    .email('Email tidak valid')
    .optional()
    .or(z.literal('')),
  kontakOrtuPhone: z
    .string()
    .min(10, 'Nomor telepon minimal 10 digit')
    .optional()
    .or(z.literal('')),
});

export type PendaftaranFormValues = z.infer<typeof pendaftaranSchema>;
