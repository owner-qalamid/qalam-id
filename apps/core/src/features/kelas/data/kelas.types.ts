import type { Kelas } from '@qalam/database';

export interface KelasFilterParams {
  search?: string;
  tahunAjar?: string;
}

export interface KelasSortParams {
  field: keyof Kelas;
  direction: 'asc' | 'desc';
}

export interface KelasListResponse {
  data: Kelas[];
  total: number;
  page: number;
  pageSize: number;
}

export interface KelasWithWali extends Kelas {
  waliKelasNama?: string;
  jumlahSiswa?: number;
}
