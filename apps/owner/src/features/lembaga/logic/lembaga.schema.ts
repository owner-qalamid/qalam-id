import { z } from 'zod';

export const lembagaSchema = z.object({
  nama: z
    .string()
    .min(2, 'Nama lembaga minimal 2 karakter')
    .max(255, 'Nama lembaga maksimal 255 karakter'),
  subdomain: z
    .string()
    .min(3, 'Subdomain minimal 3 karakter')
    .max(100, 'Subdomain maksimal 100 karakter')
    .regex(
      /^[a-z0-9-]+$/,
      'Subdomain hanya boleh huruf kecil, angka, dan tanda hubung (-)',
    ),
  alamat: z.string().max(512, 'Alamat maksimal 512 karakter').optional().or(z.literal('')),
  kontak: z.object({
    phone: z
      .string()
      .min(10, 'Nomor telepon minimal 10 digit')
      .max(15, 'Nomor telepon maksimal 15 digit')
      .regex(/^[0-9+]+$/, 'Nomor telepon hanya boleh angka dan +')
      .optional()
      .or(z.literal('')),
    email: z.string().email('Email tidak valid').optional().or(z.literal('')),
    website: z.string().url('URL website tidak valid').optional().or(z.literal('')),
  }).optional(),
  tier: z.enum(['starter', 'premium']).optional(),
});

export const unitSchema = z.object({
  nama: z
    .string()
    .min(2, 'Nama unit minimal 2 karakter')
    .max(255, 'Nama unit maksimal 255 karakter'),
  type: z.string().min(1, 'Tipe unit wajib dipilih'),
  alamat: z.string().max(512, 'Alamat maksimal 512 karakter').optional().or(z.literal('')),
  kontak: z.object({
    phone: z
      .string()
      .min(10, 'Nomor telepon minimal 10 digit')
      .max(15, 'Nomor telepon maksimal 15 digit')
      .regex(/^[0-9+]+$/, 'Nomor telepon hanya boleh angka dan +')
      .optional()
      .or(z.literal('')),
    email: z.string().email('Email tidak valid').optional().or(z.literal('')),
  }).optional(),
});

export type LembagaFormValues = z.infer<typeof lembagaSchema>;
export type UnitFormValues = z.infer<typeof unitSchema>;
