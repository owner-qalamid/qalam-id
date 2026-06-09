import { createBrowserClient } from '@qalam/auth';
import type {
  LaporanSiswa,
  LaporanGuru,
  LaporanAbsensi,
  LaporanKeuangan,
  RekapSiswaPerKelas,
  RekapAbsensiPerKelas,
  LaporanFilterParams,
} from './laporan.types';

const supabase = createBrowserClient();

export async function getLaporanSiswa(
  unitId?: string,
  params?: LaporanFilterParams,
): Promise<LaporanSiswa[]> {
  let query = supabase
    .from('siswa')
    .select('id, nama, nis, status, unit_id, kelas:kelas_id(nama), unit:unit_id(nama)');

  if (unitId) query = query.eq('unit_id', unitId);
  if (params?.status) query = query.eq('status', params.status);

  const { data, error } = await query
    .order('nama', { ascending: true });

  if (error || !data) return [];

  return data.map((s: any) => ({
    id: s.id,
    nama: s.nama,
    nis: s.nis,
    kelas: s.kelas?.nama || '-',
    status: s.status,
    unit: s.unit?.nama || '-',
  }));
}

export async function getLaporanGuru(
  unitId?: string,
): Promise<LaporanGuru[]> {
  let query = supabase
    .from('guru')
    .select('id, nama, nip, status, unit_id, unit:unit_id(nama)');

  if (unitId) query = query.eq('unit_id', unitId);

  const { data, error } = await query
    .order('nama', { ascending: true });

  if (error || !data) return [];

  return data.map((g: any) => ({
    id: g.id,
    nama: g.nama,
    nip: g.nip,
    unit: g.unit?.nama || '-',
    status: g.status,
  }));
}

export async function getLaporanAbsensi(
  unitId?: string,
  params?: LaporanFilterParams,
): Promise<LaporanAbsensi[]> {
  let query = supabase
    .from('absensi')
    .select('id, tanggal, status, keterangan, siswa_id, kelas_id, siswa:siswa_id(nama), kelas:kelas_id(nama)');

  if (params?.tanggalMulai) {
    query = query.gte('tanggal', params.tanggalMulai);
  }
  if (params?.tanggalSelesai) {
    query = query.lte('tanggal', params.tanggalSelesai);
  }
  if (params?.kelasId) {
    query = query.eq('kelas_id', params.kelasId);
  }

  // Filter by unit via siswa join
  if (unitId) {
    const { data: siswaIds } = await supabase
      .from('siswa')
      .select('id')
      .eq('unit_id', unitId);
    const ids = siswaIds?.map((s) => s.id) || [];
    if (ids.length > 0) {
      query = query.in('siswa_id', ids);
    }
  }

  const { data, error } = await query
    .order('tanggal', { ascending: false })
    .limit(500);

  if (error || !data) return [];

  return data.map((a: any) => ({
    id: a.id,
    siswaNama: a.siswa?.nama || '-',
    kelas: a.kelas?.nama || '-',
    tanggal: a.tanggal,
    status: a.status,
    keterangan: a.keterangan,
  }));
}

export async function getLaporanKeuangan(
  unitId?: string,
  params?: LaporanFilterParams,
): Promise<LaporanKeuangan[]> {
  let query = supabase
    .from('tagihan')
    .select('id, bulan, tahun, jumlah, status, siswa_id, pembayaran:pembayaran(tanggal)');

  if (params?.status) query = query.eq('status', params.status);
  if (unitId) {
    const { data: siswaIds } = await supabase
      .from('siswa')
      .select('id')
      .eq('unit_id', unitId);
    const ids = siswaIds?.map((s) => s.id) || [];
    if (ids.length > 0) {
      query = query.in('siswa_id', ids);
    }
  }

  const { data, error } = await query
    .order('tahun', { ascending: false })
    .order('bulan', { ascending: false })
    .limit(500);

  if (error || !data) return [];

  // Fetch siswa names
  const siswaIds = Array.from(new Set(data.map((t) => t.siswa_id)));
  const { data: siswaData } = await supabase
    .from('siswa')
    .select('id, nama')
    .in('id', siswaIds);

  const siswaMap: Record<string, string> = {};
  if (siswaData) {
    siswaData.forEach((s) => {
      siswaMap[s.id] = s.nama;
    });
  }

  return data.map((t: any) => ({
    id: t.id,
    siswaNama: siswaMap[t.siswa_id] || '-',
    bulan: t.bulan,
    tahun: t.tahun,
    jumlah: t.jumlah,
    status: t.status,
    tanggalBayar:
      t.pembayaran && t.pembayaran.length > 0
        ? t.pembayaran[0].tanggal
        : null,
  }));
}

export async function getRekapSiswaPerKelas(
  unitId?: string,
): Promise<RekapSiswaPerKelas[]> {
  let query = supabase
    .from('siswa')
    .select('id, status, kelas_id, kelas:kelas_id(nama)');

  if (unitId) query = query.eq('unit_id', unitId);

  const { data, error } = await query;
  if (error || !data) return [];

  const grouped: Record<string, { total: number; aktif: number; lulus: number }> = {};
  data.forEach((s: any) => {
    const kelasNama = s.kelas?.nama || 'Tanpa Kelas';
    if (!grouped[kelasNama]) {
      grouped[kelasNama] = { total: 0, aktif: 0, lulus: 0 };
    }
    grouped[kelasNama].total++;
    if (s.status === 'aktif') grouped[kelasNama].aktif++;
    if (s.status === 'lulus') grouped[kelasNama].lulus++;
  });

  return Object.entries(grouped)
    .map(([kelas, counts]) => ({
      kelas,
      ...counts,
    }))
    .sort((a, b) => a.kelas.localeCompare(b.kelas));
}

export async function getRekapAbsensiPerKelas(
  unitId?: string,
  params?: LaporanFilterParams,
): Promise<RekapAbsensiPerKelas[]> {
  let query = supabase
    .from('absensi')
    .select('id, status, kelas_id, kelas:kelas_id(nama)');

  if (params?.tanggalMulai) query = query.gte('tanggal', params.tanggalMulai);
  if (params?.tanggalSelesai) query = query.lte('tanggal', params.tanggalSelesai);

  if (unitId) {
    const { data: kelasData } = await supabase
      .from('kelas')
      .select('id')
      .eq('unit_id', unitId);
    const kelasIds = kelasData?.map((k) => k.id) || [];
    if (kelasIds.length > 0) {
      query = query.in('kelas_id', kelasIds);
    }
  }

  const { data, error } = await query;
  if (error || !data) return [];

  const grouped: Record<string, { hadir: number; sakit: number; izin: number; alpha: number; total: number }> = {};
  data.forEach((a: any) => {
    const kelasNama = a.kelas?.nama || 'Tanpa Kelas';
    if (!grouped[kelasNama]) {
      grouped[kelasNama] = { hadir: 0, sakit: 0, izin: 0, alpha: 0, total: 0 };
    }
    grouped[kelasNama].total++;
    if (a.status === 'hadir') grouped[kelasNama].hadir++;
    else if (a.status === 'sakit') grouped[kelasNama].sakit++;
    else if (a.status === 'izin') grouped[kelasNama].izin++;
    else if (a.status === 'alpha') grouped[kelasNama].alpha++;
  });

  return Object.entries(grouped)
    .map(([kelas, counts]) => ({
      kelas,
      ...counts,
    }))
    .sort((a, b) => a.kelas.localeCompare(b.kelas));
}
