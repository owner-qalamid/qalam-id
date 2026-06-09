export type LaporanJenis = 'siswa' | 'guru' | 'absensi' | 'keuangan';

export interface LaporanFilterParams {
  unitId?: string;
  kelasId?: string;
  tanggalMulai?: string;
  tanggalSelesai?: string;
  status?: string;
}

export interface LaporanSiswa {
  id: string;
  nama: string;
  nis: string;
  kelas: string;
  status: string;
  unit: string;
}

export interface LaporanGuru {
  id: string;
  nama: string;
  nip: string | null;
  unit: string;
  status: string;
}

export interface LaporanAbsensi {
  id: string;
  siswaNama: string;
  kelas: string;
  tanggal: string;
  status: string;
  keterangan: string | null;
}

export interface LaporanKeuangan {
  id: string;
  siswaNama: string;
  bulan: number;
  tahun: number;
  jumlah: number;
  status: string;
  tanggalBayar: string | null;
}

export interface RekapSiswaPerKelas {
  kelas: string;
  total: number;
  aktif: number;
  lulus: number;
}

export interface RekapAbsensiPerKelas {
  kelas: string;
  hadir: number;
  sakit: number;
  izin: number;
  alpha: number;
  total: number;
}
