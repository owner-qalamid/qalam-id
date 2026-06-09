import type { Pendaftaran } from '@qalam/database';

export interface PendaftaranFilterParams {
  status?: string;
  search?: string;
  unitId?: string;
}

export interface PendaftaranListResponse {
  data: PendaftaranWithUnit[];
  total: number;
  page: number;
  pageSize: number;
}

export interface PendaftaranWithUnit extends Pendaftaran {
  unitNama?: string;
}

export interface CreatePendaftaranInput {
  lembagaId: string;
  unitId?: string | null;
  calonSiswaData: {
    nama: string;
    tanggalLahir?: string;
    jenisKelamin?: string;
    alamat?: string;
    asalSekolah?: string;
    kontakOrtu?: {
      namaAyah?: string;
      namaIbu?: string;
      telepon?: string;
      email?: string;
    };
  };
}

export interface UpdatePendaftaranStatusInput {
  id: string;
  status: 'diterima' | 'ditolak';
  catatan?: string;
}
