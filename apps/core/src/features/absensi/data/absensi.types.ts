import type { Absensi } from '@qalam/database';

export interface AbsensiFilterParams {
  status?: string;
}

export interface AbsensiListParams {
  kelasId: string;
  tanggal: string;
}

export interface AbsensiListResponse {
  data: Absensi[];
  total: number;
}

export interface BulkAbsensiInput {
  siswaIds: string[];
  kelasId: string;
  tanggal: string;
  statuses: ('hadir' | 'sakit' | 'izin' | 'alpha')[];
}
