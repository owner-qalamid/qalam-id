import type { Donasi } from '@qalam/database';

export interface DonasiWithRelations extends Donasi {
  lembaga?: {
    id: string;
    nama: string;
  };
  unit?: {
    id: string;
    nama: string;
  };
  donaturUser?: {
    id: string;
    email: string;
    nama?: string;
  };
}

export interface DonasiStats {
  totalDonasi: number;
  totalJumlah: number;
  totalPending: number;
  totalDiterima: number;
  totalDitolak: number;
  jumlahBulanIni: number;
}

export interface DonasiFormData {
  lembagaId: string;
  unitId?: string;
  donaturUserId?: string;
  jumlah: number;
  tanggal: string;
  keterangan?: string;
  status?: 'pending' | 'diterima' | 'ditolak';
}

export const STATUS_DONASI_LABEL: Record<string, string> = {
  pending: 'Pending',
  diterima: 'Diterima',
  ditolak: 'Ditolak',
};

export const STATUS_DONASI_VARIANT: Record<string, 'warning' | 'success' | 'destructive'> = {
  pending: 'warning',
  diterima: 'success',
  ditolak: 'destructive',
};
