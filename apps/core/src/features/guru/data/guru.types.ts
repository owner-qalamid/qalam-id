import type { Guru } from '@qalam/database';

export interface GuruFilterParams {
  search?: string;
  mataPelajaran?: string;
}

export interface GuruSortParams {
  field: keyof Guru;
  direction: 'asc' | 'desc';
}

export interface GuruListResponse {
  data: Guru[];
  total: number;
  page: number;
  pageSize: number;
}
