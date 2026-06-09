import type { Tagihan, Pembayaran } from '@qalam/database';

export interface TagihanWithRelations extends Tagihan {
  siswa?: {
    id: string;
    nama: string;
    nis: string;
  };
  unit?: {
    id: string;
    nama: string;
  };
  pembayaran?: Pembayaran[];
}

export interface TagihanStats {
  totalTagihan: number;
  totalJumlah: number;
  totalLunas: number;
  totalPiutang: number;
  persentaseLunas: number;
}

export interface PembayaranFormData {
  tagihanId: string;
  tanggal: string;
  jumlah: number;
  metode: 'tunai' | 'transfer' | 'qris' | 'edc';
  buktiUrl?: string;
}

export interface TagihanFormData {
  siswaId: string;
  bulan: number;
  tahun: number;
  jumlah: number;
  jenis: 'spp' | 'gedung' | 'daftar_ulang' | 'ekstra' | 'lainnya';
}

export const JENIS_TAGIHAN_LABEL: Record<string, string> = {
  spp: 'SPP',
  gedung: 'Gedung',
  daftar_ulang: 'Daftar Ulang',
  ekstra: 'Ekstrakurikuler',
  lainnya: 'Lainnya',
};

export const METODE_PEMBAYARAN_LABEL: Record<string, string> = {
  tunai: 'Tunai',
  transfer: 'Transfer Bank',
  qris: 'QRIS',
  edc: 'EDC / Kartu',
};

export const STATUS_TAGIHAN_LABEL: Record<string, string> = {
  belum_lunas: 'Belum Lunas',
  lunas: 'Lunas',
  angsuran: 'Angsuran',
};
