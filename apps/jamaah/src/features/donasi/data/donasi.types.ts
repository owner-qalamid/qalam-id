import type { Donasi } from '@qalam/database';

export type DonasiStatus = 'pending' | 'terkonfirmasi' | 'batal';

export type DonasiWithUnit = Donasi & {
  unit?: { id: string; nama: string } | null;
};

export type DonasiStats = {
  totalJumlah: number;
  totalDonasi: number;
  donasiTerakhir: DonasiWithUnit | null;
};

export type CreateDonasiInput = {
  lembagaId: string;
  unitId?: string | null;
  donaturUserId?: string | null;
  jumlah: number;
  tanggal: string;
  keterangan?: string | null;
};

export type UpdateDonasiStatusInput = {
  id: string;
  status: DonasiStatus;
};
