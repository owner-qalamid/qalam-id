'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button, Input, Card, CardHeader, CardTitle, CardContent } from '@qalam/ui';
import { useCreatePendaftaran, useUnits } from '../logic/use-pendaftaran';
import { pendaftaranSchema, type PendaftaranFormValues } from '../logic/pendaftaran.schema';
import { useTenant } from '@/lib/tenant-context';
import { CheckCircle, User, GraduationCap, Phone, Mail } from 'lucide-react';

export default function PendaftaranForm() {
  const { lembagaId } = useTenant();
  const createPendaftaran = useCreatePendaftaran();
  const { data: units } = useUnits(lembagaId ?? undefined);
  const [success, setSuccess] = useState<{ id: string } | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<PendaftaranFormValues>({
    resolver: zodResolver(pendaftaranSchema),
    defaultValues: {
      nama: '',
      tanggalLahir: '',
      jenisKelamin: '',
      alamat: '',
      asalSekolah: '',
      unitId: '',
      namaOrtu: '',
      kontakOrtuEmail: '',
      kontakOrtuPhone: '',
    },
  });

  const onSubmit = async (data: PendaftaranFormValues) => {
    try {
      const result = await createPendaftaran.mutateAsync({
        lembagaId: lembagaId!,
        unitId: data.unitId || null,
        calonSiswaData: {
          nama: data.nama,
          tanggalLahir: data.tanggalLahir,
          jenisKelamin: data.jenisKelamin,
          alamat: data.alamat,
          asalSekolah: data.asalSekolah,
        },
        namaOrtu: data.namaOrtu,
        kontakOrtu: {
          email: data.kontakOrtuEmail || undefined,
          phone: data.kontakOrtuPhone || undefined,
        },
      });
      console.log('Pendaftaran berhasil');
      setSuccess(result);
    } catch (error) {
      console.error('Gagal mendaftarkan:', error);
    }
  };

  if (success) {
    return (
      <Card>
        <CardContent className="py-12 text-center">
          <div className="flex justify-center mb-4">
            <div className="bg-green-100 rounded-full p-4">
              <CheckCircle className="h-12 w-12 text-green-600" />
            </div>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Pendaftaran Berhasil!
          </h2>
          <p className="text-gray-600 mb-4">
            Terima kasih telah mendaftar. Berikut ID pendaftaran Anda:
          </p>
          <div className="bg-gray-50 rounded-lg p-4 inline-block">
            <code className="text-lg font-mono font-bold text-emerald-700">
              {success.id}
            </code>
          </div>
          <p className="text-sm text-gray-500 mt-4">
            Silakan simpan ID ini untuk pengecekan status pendaftaran.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <GraduationCap className="h-5 w-5 text-emerald-600" />
          Form Pendaftaran Calon Siswa
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* Section: Data Calon Siswa */}
          <div>
            <h3 className="text-sm font-semibold text-gray-800 mb-3 flex items-center gap-2">
              <User className="h-4 w-4" /> Data Calon Siswa
            </h3>
            <div className="space-y-3">
              {/* Nama */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Nama Lengkap Calon Siswa
                </label>
                <Input
                  {...register('nama')}
                  placeholder="Masukkan nama lengkap"
                />
                {errors.nama && (
                  <p className="text-red-500 text-sm mt-1">{errors.nama.message}</p>
                )}
              </div>

              {/* Tanggal Lahir */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Tanggal Lahir
                </label>
                <input
                  type="date"
                  {...register('tanggalLahir')}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
                />
                {errors.tanggalLahir && (
                  <p className="text-red-500 text-sm mt-1">{errors.tanggalLahir.message}</p>
                )}
              </div>

              {/* Jenis Kelamin */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Jenis Kelamin
                </label>
                <select
                  {...register('jenisKelamin')}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none bg-white"
                >
                  <option value="">Pilih jenis kelamin</option>
                  <option value="Laki-laki">Laki-laki</option>
                  <option value="Perempuan">Perempuan</option>
                </select>
                {errors.jenisKelamin && (
                  <p className="text-red-500 text-sm mt-1">{errors.jenisKelamin.message}</p>
                )}
              </div>

              {/* Alamat */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Alamat
                </label>
                <textarea
                  {...register('alamat')}
                  rows={2}
                  placeholder="Alamat lengkap"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none resize-none"
                />
                {errors.alamat && (
                  <p className="text-red-500 text-sm mt-1">{errors.alamat.message}</p>
                )}
              </div>

              {/* Asal Sekolah */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Asal Sekolah (opsional)
                </label>
                <Input
                  {...register('asalSekolah')}
                  placeholder="Nama sekolah sebelumnya"
                />
              </div>

              {/* Unit Tujuan */}
              {units && units.length > 0 && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Unit Tujuan
                  </label>
                  <select
                    {...register('unitId')}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none bg-white"
                  >
                    <option value="">Pilih unit</option>
                    {units.map((u) => (
                      <option key={u.id} value={u.id}>
                        {u.nama}
                      </option>
                    ))}
                  </select>
                  {errors.unitId && (
                    <p className="text-red-500 text-sm mt-1">{errors.unitId.message}</p>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Divider */}
          <hr className="border-gray-200" />

          {/* Section: Data Orang Tua */}
          <div>
            <h3 className="text-sm font-semibold text-gray-800 mb-3 flex items-center gap-2">
              <Phone className="h-4 w-4" /> Data Orang Tua / Wali
            </h3>
            <div className="space-y-3">
              {/* Nama Orang Tua */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Nama Orang Tua / Wali
                </label>
                <Input
                  {...register('namaOrtu')}
                  placeholder="Masukkan nama orang tua"
                />
                {errors.namaOrtu && (
                  <p className="text-red-500 text-sm mt-1">{errors.namaOrtu.message}</p>
                )}
              </div>

              {/* Email Orang Tua */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  <Mail className="h-3.5 w-3.5 inline mr-1" />
                  Email (opsional)
                </label>
                <Input
                  type="email"
                  {...register('kontakOrtuEmail')}
                  placeholder="email@contoh.com"
                />
                {errors.kontakOrtuEmail && (
                  <p className="text-red-500 text-sm mt-1">{errors.kontakOrtuEmail.message}</p>
                )}
              </div>

              {/* No. Telepon */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  <Phone className="h-3.5 w-3.5 inline mr-1" />
                  No. Telepon (opsional)
                </label>
                <Input
                  type="tel"
                  {...register('kontakOrtuPhone')}
                  placeholder="08xxxxxxxxxx"
                />
                {errors.kontakOrtuPhone && (
                  <p className="text-red-500 text-sm mt-1">{errors.kontakOrtuPhone.message}</p>
                )}
              </div>
            </div>
          </div>

          <Button
            type="submit"
            disabled={isSubmitting || createPendaftaran.isPending}
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white"
          >
            {createPendaftaran.isPending ? 'Mendaftarkan...' : 'Daftarkan'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
