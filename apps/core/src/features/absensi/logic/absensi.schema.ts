import { z } from 'zod';

export const absensiFormSchema = z.object({
  siswaId: z.string().min(1, 'Siswa wajib dipilih'),
  kelasId: z.string().min(1, 'Kelas wajib dipilih'),
  tanggal: z.string().min(1, 'Tanggal wajib diisi'),
  status: z.enum(['hadir', 'sakit', 'izin', 'alpha']),
  keterangan: z.string().optional().or(z.literal('')),
});

export const absensiBulkSchema = z.object({
  kelasId: z.string().min(1, 'Kelas wajib dipilih'),
  tanggal: z.string().min(1, 'Tanggal wajib diisi'),
  entries: z.array(
    z.object({
      siswaId: z.string(),
      status: z.enum(['hadir', 'sakit', 'izin', 'alpha']),
    }),
  ),
});

export type AbsensiFormValues = z.infer<typeof absensiFormSchema>;
export type AbsensiBulkValues = z.infer<typeof absensiBulkSchema>;
