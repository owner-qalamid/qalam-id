import { db } from '@qalam/database';
import { lembaga, unit, user, siswa, guru, kelas, pendaftaran } from '@qalam/database';
import { count } from 'drizzle-orm';
import type { SystemStats } from './pengaturan.types';

/**
 * Ambil statistik sistem secara keseluruhan.
 * Menghitung total entri di tabel-tabel utama platform.
 */
export async function getSystemStats(): Promise<SystemStats> {
  const [
    [{ totalLembaga }],
    [{ totalUsers }],
    [{ totalSiswa }],
    [{ totalGuru }],
    [{ totalKelas }],
    [{ totalUnit }],
    [{ totalPendaftaran }],
  ] = await Promise.all([
    db.select({ totalLembaga: count() }).from(lembaga),
    db.select({ totalUsers: count() }).from(user),
    db.select({ totalSiswa: count() }).from(siswa),
    db.select({ totalGuru: count() }).from(guru),
    db.select({ totalKelas: count() }).from(kelas),
    db.select({ totalUnit: count() }).from(unit),
    db.select({ totalPendaftaran: count() }).from(pendaftaran),
  ]);

  return {
    totalLembaga,
    totalUsers,
    totalSiswa,
    totalGuru,
    totalKelas,
    totalUnit,
    totalPendaftaran,
  };
}
