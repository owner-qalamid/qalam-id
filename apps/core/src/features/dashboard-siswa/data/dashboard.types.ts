export type Semester = 1 | 2;

export interface DashboardFilterParams {
  semester?: Semester;
  tahunAjar?: string;
}

export interface SiswaProfile {
  id: string;
  unitId: string;
  nama: string;
  nis: string;
  fotoUrl: string | null;
  tanggalLahir: string | null;
  jenisKelamin: 'L' | 'P' | null;
  status: string;
  kelas?: {
    id: string;
    nama: string;
    waliKelas?: {
      nama: string;
    } | null;
  } | null;
}

export interface SiswaKelas {
  id: string;
  nama: string;
  waliKelasGuruId: string | null;
  waliKelas?: {
    nama: string;
  } | null;
  tahunAjar: string;
}

export interface SiswaNilai {
  id: string;
  siswaId: string;
  mataPelajaran: string;
  jenis: string;
  nilai: number;
  semester: Semester;
}

export interface SiswaAbsensi {
  id: string;
  siswaId: string;
  kelasId: string;
  tanggal: string;
  status: 'hadir' | 'sakit' | 'izin' | 'alpha' | 'dispensasi';
  keterangan: string | null;
}

export interface SiswaTagihan {
  id: string;
  siswaId: string;
  bulan: number;
  tahun: number;
  jumlah: number;
  status: 'lunas' | 'belum_lunas' | 'sebagian';
  pembayaran?: {
    id: string;
    jumlah: number;
    tanggal: string;
  }[];
}

export interface SiswaRaport {
  id: string;
  siswaId: string;
  semester: Semester;
  fileUrl: string;
  catatan: string | null;
}
