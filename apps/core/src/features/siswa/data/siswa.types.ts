import type { Siswa } from '@qalam/database';

export interface SiswaFilterParams {
  search?: string;
  status?: string;
  jenisKelamin?: string;
}

export interface SiswaSortParams {
  field: keyof Siswa;
  direction: 'asc' | 'desc';
}

export interface SiswaListResponse {
  data: Siswa[];
  total: number;
  page: number;
  pageSize: number;
}
