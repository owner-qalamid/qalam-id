export interface TagihanListParams {
  ortuUserId: string;
}

export interface TagihanListItem {
  id: string;
  siswaId: string;
  siswaNama: string;
  bulan: number;
  tahun: number;
  jumlah: number;
  status: 'belum_lunas' | 'lunas' | 'cicil';
  jenis: string;
  sisa: number;
}

export interface TagihanDetail {
  id: string;
  siswaId: string;
  siswaNama: string;
  bulan: number;
  tahun: number;
  jumlah: number;
  status: 'belum_lunas' | 'lunas' | 'cicil';
  jenis: string;
  pembayaran: PembayaranItem[];
  sisa: number;
}

export interface PembayaranItem {
  id: string;
  tagihanId: string;
  tanggal: string;
  jumlah: number;
  metode: string;
  buktiUrl: string | null;
}

export interface TagihanStats {
  totalTagihan: number;
  totalTerbayar: number;
  sisa: number;
  countLunas: number;
  countPending: number;
}

export interface CreatePembayaranData {
  tagihanId: string;
  tanggal: string;
  jumlah: number;
  metode: 'tunai' | 'transfer' | 'qris' | 'edc';
  buktiUrl?: string;
}

export interface UpdatePembayaranData {
  id: string;
  tanggal?: string;
  jumlah?: number;
  metode?: string;
  buktiUrl?: string;
}
