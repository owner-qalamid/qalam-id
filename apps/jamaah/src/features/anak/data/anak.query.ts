import { db } from '@qalam/database';
import { and, eq, avg, sql, count } from 'drizzle-orm';
import {
  ortuSiswa,
  siswa,
  kelas,
  nilai,
  absensi,
  raport,
  guru,
} from '@qalam/database';
import type {
  AnakListItem,
  AnakDetail,
  AnakNilaiItem,
  AnakAbsensiItem,
  AnakAbsensiRekap,
  AnakRaportItem,
  AnakStats,
} from './anak.types';

export async function getAnakList(ortuUserId: string): Promise<AnakListItem[]> {
  const rows = await db
    .select({
      id: siswa.id,
      nama: siswa.nama,
      nis: siswa.nis,
      fotoUrl: siswa.fotoUrl,
      status: siswa.status,
      kelas: kelas.nama,
      unitId: siswa.unitId,
    })
    .from(ortuSiswa)
    .innerJoin(siswa, eq(ortuSiswa.siswaId, siswa.id))
    .leftJoin(kelas, eq(siswa.unitId, kelas.unitId))
    .where(eq(ortuSiswa.ortuUserId, ortuUserId));

  return rows;
}

export async function getAnakById(siswaId: string): Promise<AnakDetail | null> {
  const rows = await db
    .select({
      id: siswa.id,
      nama: siswa.nama,
      nis: siswa.nis,
      fotoUrl: siswa.fotoUrl,
      tanggalLahir: siswa.tanggalLahir,
      jenisKelamin: siswa.jenisKelamin,
      status: siswa.status,
      kelasId: kelas.id,
      kelasNama: kelas.nama,
      tahunAjar: kelas.tahunAjar,
      waliKelasNama: guru.nama,
    })
    .from(siswa)
    .leftJoin(kelas, eq(siswa.unitId, kelas.unitId))
    .leftJoin(guru, eq(kelas.waliKelasGuruId, guru.id))
    .where(eq(siswa.id, siswaId))
    .limit(1);

  if (rows.length === 0) return null;

  const row = rows[0];
  return {
    id: row.id,
    nama: row.nama,
    nis: row.nis,
    fotoUrl: row.fotoUrl,
    tanggalLahir: row.tanggalLahir,
    jenisKelamin: row.jenisKelamin,
    status: row.status,
    kelas: row.kelasId
      ? {
          id: row.kelasId,
          nama: row.kelasNama ?? '',
          tahunAjar: row.tahunAjar ?? '',
          waliKelas: row.waliKelasNama,
        }
      : null,
  };
}

export async function getAnakNilai(
  siswaId: string,
  semester?: string,
): Promise<AnakNilaiItem[]> {
  const conditions = [eq(nilai.siswaId, siswaId)];
  if (semester) {
    conditions.push(eq(nilai.semester, semester));
  }

  const rows = await db
    .select()
    .from(nilai)
    .where(and(...conditions))
    .orderBy(nilai.mataPelajaran);

  return rows;
}

export async function getAnakAbsensi(
  siswaId: string,
  semester?: string,
): Promise<AnakAbsensiItem[]> {
  const conditions = [eq(absensi.siswaId, siswaId)];
  if (semester) {
    conditions.push(
      sql`EXTRACT(YEAR FROM ${absensi.tanggal})::text || '-' || LPAD(EXTRACT(MONTH FROM ${absensi.tanggal})::text, 2, '0') = ${semester}`,
    );
  }

  const rows = await db
    .select()
    .from(absensi)
    .where(and(...conditions))
    .orderBy(absensi.tanggal);

  return rows as AnakAbsensiItem[];
}

export async function getAnakRaport(siswaId: string): Promise<AnakRaportItem[]> {
  const rows = await db
    .select()
    .from(raport)
    .where(eq(raport.siswaId, siswaId))
    .orderBy(raport.semester);

  return rows;
}

export async function getAnakStats(siswaId: string): Promise<AnakStats> {
  const nilaiResult = await db
    .select({
      rataRata: avg(nilai.nilai).mapWith(Number),
      total: count(),
    })
    .from(nilai)
    .where(eq(nilai.siswaId, siswaId));

  const absensiResult = await db
    .select({
      hadir: sql<number>`COUNT(*) FILTER (WHERE ${absensi.status} = 'hadir')`.mapWith(Number),
      sakit: sql<number>`COUNT(*) FILTER (WHERE ${absensi.status} = 'sakit')`.mapWith(Number),
      izin: sql<number>`COUNT(*) FILTER (WHERE ${absensi.status} = 'izin')`.mapWith(Number),
      alpha: sql<number>`COUNT(*) FILTER (WHERE ${absensi.status} = 'alpha')`.mapWith(Number),
      total: count(),
    })
    .from(absensi)
    .where(eq(absensi.siswaId, siswaId));

  const n = nilaiResult[0];
  const a = absensiResult[0];

  const totalAbsensi = a?.total ?? 0;
  const kehadiran = a?.hadir ?? 0;

  return {
    rataRataNilai: n?.rataRata ? Math.round(n.rataRata * 100) / 100 : null,
    persentaseKehadiran: totalAbsensi > 0 ? Math.round((kehadiran / totalAbsensi) * 100) : 0,
    totalNilai: n?.total ?? 0,
    totalAbsensi,
  };
}
