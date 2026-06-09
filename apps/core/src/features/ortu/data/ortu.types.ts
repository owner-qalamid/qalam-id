import type { User } from '@qalam/database';

export interface OrtuListResponse {
  data: OrtuWithRelations[];
  total: number;
  page: number;
  pageSize: number;
}

export interface OrtuWithRelations extends User {
  jumlahAnak: number;
  anakList?: {
    siswaId: string;
    nama: string;
    nis?: string | null;
    hubungan: string;
  }[];
}

export interface OrtuAnak {
  siswaId: string;
  nama: string;
  nis?: string | null;
  hubungan: string;
}

export interface LinkOrtuToSiswaInput {
  ortuUserId: string;
  siswaId: string;
  hubungan: 'ayah' | 'ibu' | 'wali';
}

export interface CreateOrtuInput {
  email: string;
  nama: string;
  phone?: string | null;
}
