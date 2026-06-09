import { createBrowserClient } from '@qalam/auth';
import type {
  SiswaProfile,
  SiswaKelas,
  SiswaNilai,
  SiswaAbsensi,
  SiswaTagihan,
  SiswaRaport,
  Semester,
  DashboardFilterParams,
} from './dashboard.types';

const supabase = createBrowserClient();

export async function getSiswaProfile(siswaId: string): Promise<SiswaProfile | null> {
  const { data, error } = await supabase
    .from('siswa')
    .select('*, kelas:kelas_id(*)')
    .eq('id', siswaId)
    .single();

  if (error || !data) return null;

  return {
    id: data.id,
    unitId: data.unit_id,
    nama: data.nama,
    nis: data.nis,
    fotoUrl: data.foto_url,
    tanggalLahir: data.tanggal_lahir,
    jenisKelamin: data.jenis_kelamin,
    status: data.status,
    kelas: data.kelas
      ? {
          id: data.kelas.id,
          nama: data.kelas.nama,
        }
      : null,
  };
}

export async function getSiswaKelas(siswaId: string): Promise<SiswaKelas | null> {
  // Get the kelas_id from siswa record
  const { data: siswa } = await supabase
    .from('siswa')
    .select('kelas_id')
    .eq('id', siswaId)
    .single();

  if (!siswa?.kelas_id) return null;

  const { data, error } = await supabase
    .from('kelas')
    .select('*, waliKelas:wali_kelas_guru_id(nama)')
    .eq('id', siswa.kelas_id)
    .single();

  if (error || !data) return null;

  return {
    id: data.id,
    nama: data.nama,
    waliKelasGuruId: data.wali_kelas_guru_id,
    waliKelas: data.waliKelas ? { nama: data.waliKelas.nama } : null,
    tahunAjar: data.tahun_ajar,
  };
}

export async function getSiswaNilai(
  siswaId: string,
  semester?: Semester,
): Promise<SiswaNilai[]> {
  let query = supabase
    .from('nilai')
    .select('*')
    .eq('siswa_id', siswaId);

  if (semester) {
    query = query.eq('semester', semester);
  }

  const { data, error } = await query.order('mata_pelajaran', { ascending: true });

  if (error || !data) return [];

  return data.map((n) => ({
    id: n.id,
    siswaId: n.siswa_id,
    mataPelajaran: n.mata_pelajaran,
    jenis: n.jenis,
    nilai: n.nilai,
    semester: n.semester as Semester,
  }));
}

export async function getSiswaAbsensi(
  siswaId: string,
  semester?: Semester,
): Promise<SiswaAbsensi[]> {
  // Get kelas_id first to scope absensi
  const { data: siswa } = await supabase
    .from('siswa')
    .select('kelas_id')
    .eq('id', siswaId)
    .single();

  let query = supabase
    .from('absensi')
    .select('*')
    .eq('siswa_id', siswaId);

  if (siswa?.kelas_id) {
    query = query.eq('kelas_id', siswa.kelas_id);
  }

  const { data, error } = await query
    .order('tanggal', { ascending: false })
    .limit(100);

  if (error || !data) return [];

  return data.map((a) => ({
    id: a.id,
    siswaId: a.siswa_id,
    kelasId: a.kelas_id,
    tanggal: a.tanggal,
    status: a.status as SiswaAbsensi['status'],
    keterangan: a.keterangan,
  }));
}

export async function getSiswaTagihan(siswaId: string): Promise<SiswaTagihan[]> {
  const { data, error } = await supabase
    .from('tagihan')
    .select('*')
    .eq('siswa_id', siswaId)
    .order('tahun', { ascending: false })
    .order('bulan', { ascending: false });

  if (error || !data) return [];

  // Fetch related pembayaran for each tagihan
  const tagihanIds = data.map((t) => t.id);
  const { data: pembayaranData } = await supabase
    .from('pembayaran')
    .select('id, tagihan_id, jumlah, tanggal')
    .in('tagihan_id', tagihanIds);

  const pembayaranByTagihan: Record<string, any[]> = {};
  if (pembayaranData) {
    pembayaranData.forEach((p) => {
      if (!pembayaranByTagihan[p.tagihan_id]) {
        pembayaranByTagihan[p.tagihan_id] = [];
      }
      pembayaranByTagihan[p.tagihan_id].push({
        id: p.id,
        jumlah: p.jumlah,
        tanggal: p.tanggal,
      });
    });
  }

  return data.map((t) => ({
    id: t.id,
    siswaId: t.siswa_id,
    bulan: t.bulan,
    tahun: t.tahun,
    jumlah: t.jumlah,
    status: t.status as SiswaTagihan['status'],
    pembayaran: pembayaranByTagihan[t.id] || [],
  }));
}

export async function getSiswaRaport(siswaId: string): Promise<SiswaRaport[]> {
  const { data, error } = await supabase
    .from('raport')
    .select('*')
    .eq('siswa_id', siswaId)
    .order('semester', { ascending: false });

  if (error || !data) return [];

  return data.map((r) => ({
    id: r.id,
    siswaId: r.siswa_id,
    semester: r.semester as Semester,
    fileUrl: r.file_url,
    catatan: r.catatan,
  }));
}

export type {
  SiswaProfile,
  SiswaKelas,
  SiswaNilai,
  SiswaAbsensi,
  SiswaTagihan,
  SiswaRaport,
  Semester,
  DashboardFilterParams,
};
