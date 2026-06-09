import { z } from 'zod';

export const emailSchema = z.string().email('Email tidak valid');

export const phoneSchema = z
  .string()
  .min(10, 'Nomor telepon minimal 10 digit')
  .max(15, 'Nomor telepon maksimal 15 digit')
  .regex(/^[0-9+]+$/, 'Nomor telepon hanya boleh angka dan +');

export const nisSchema = z
  .string()
  .min(1, 'NIS wajib diisi')
  .max(50, 'NIS maksimal 50 karakter');

export const namaSchema = z
  .string()
  .min(2, 'Nama minimal 2 karakter')
  .max(255, 'Nama maksimal 255 karakter');

export const requiredString = (field: string) =>
  z.string().min(1, `${field} wajib diisi`);
