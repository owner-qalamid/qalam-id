export interface AnakListParams {
  ortuUserId: string;
}

export interface AnakFilter {
  status?: string;
  unitId?: string;
}

export interface AnakListItem {
  id: string;
  nama: string;
  nis: string | null;
  fotoUrl: string | null;
  status: string;
  kelas: string | null;
  unitId: string;
}

export interface AnakDetail {
  id: string;
  nama: string;
  nis: string | null;
  fotoUrl: string | null;
  tanggalLahir: string | null;
  jenisKelamin: string | null;
  status: string;
  kelas: {
    id: string;
    nama: string;
    tahunAjar: string;
    waliKelas: string | null;
  } | null;
}

export interface AnakNilaiItem {
  id: string;
  mataPelajaran: string;
  jenis: string;
  nilai: number;
  semester: string;
}

export interface AnakNilaiRataRata {
  rataRata: number;
  totalMapel: number;
}

export interface AnakAbsensiItem {
  id: string;
  tanggal: string;
  status: 'hadir' | 'sakit' | 'izin' | 'alpha';
  keterangan: string | null;
}

export interface AnakAbsensiRekap {
  hadir: number;
  sakit: number;
  izin: number;
  alpha: number;
  total: number;
  persentaseKehadiran: number;
}

export interface AnakRaportItem {
  id: string;
  semester: string;
  fileUrl: string | null;
  catatan: string | null;
}

export interface AnakStats {
  rataRataNilai: number | null;
  persentaseKehadiran: number;
  totalNilai: number;
  totalAbsensi: number;
}
