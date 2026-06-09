import type { Pendaftaran } from '@qalam/database';

export type PendaftaranStatus = 'pending' | 'diterima' | 'ditolak';

export type PendaftaranWithUnit = Pendaftaran & {
  unit?: { id: string; nama: string } | null;
};

export type CreatePendaftaranInput = {
  lembagaId: string;
  unitId?: string | null;
  ortuUserId?: string | null;
  calonSiswaData: {
    nama: string;
    tanggalLahir?: string;
    jenisKelamin?: string;
    alamat?: string;
    asalSekolah?: string;
  };
  namaOrtu: string;
  kontakOrtu: {
    email?: string;
    phone?: string;
  };
};

export type CekPendaftaranResult = {
  exists: boolean;
  pendaftaran?: PendaftaranWithUnit;
};
