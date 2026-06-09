'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter, useSearchParams } from 'next/navigation';
import { createBrowserClient } from '@qalam/auth';
import { Button, Input, Card, CardHeader, CardTitle, CardDescription, CardContent } from '@qalam/ui';
import {
  pendaftaranPublicSchema,
  type PendaftaranPublicValues,
} from '@/features/pendaftaran/logic/pendaftaran.schema';
import { Loader2, CheckCircle, Users, Calendar, MapPin, School, Phone, Mail } from 'lucide-react';
import Link from 'next/link';
import type { Unit } from '@qalam/database';

export default function DaftarPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const supabase = createBrowserClient();
  const [units, setUnits] = useState<Unit[]>([]);
  const [lembagaId, setLembagaId] = useState<string | null>(null);
  const [lembagaNama, setLembagaNama] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [loadingLembaga, setLoadingLembaga] = useState(true);

  // Resolve tenant from hostname or query param
  useEffect(() => {
    async function resolve() {
      try {
        const hostname = window.location.hostname;
        // Try from subdomain
        const { data: lembagaData } = await supabase
          .from('lembaga')
          .select('id, nama')
          .eq('subdomain', hostname.split('.')[0])
          .maybeSingle();

        if (lembagaData) {
          setLembagaId(lembagaData.id);
          setLembagaNama(lembagaData.nama);

          const { data: unitData } = await supabase
            .from('unit')
            .select('*')
            .eq('lembaga_id', lembagaData.id);

          if (unitData) setUnits(unitData as Unit[]);
        } else {
          // Fallback: show error
          setSubmitError('Lembaga tidak ditemukan. Pastikan Anda mengakses melalui subdomain yang benar.');
        }
      } catch {
        setSubmitError('Gagal memuat data lembaga.');
      } finally {
        setLoadingLembaga(false);
      }
    }
    resolve();
  }, [supabase]);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PendaftaranPublicValues>({
    resolver: zodResolver(pendaftaranPublicSchema),
    defaultValues: {
      nama: '',
      tanggalLahir: '',
      jenisKelamin: undefined,
      alamat: '',
      asalSekolah: '',
      unitId: '',
      kontakOrtuNamaAyah: '',
      kontakOrtuNamaIbu: '',
      kontakOrtuTelepon: '',
      kontakOrtuEmail: '',
    },
  });

  const onSubmit = async (values: PendaftaranPublicValues) => {
    if (!lembagaId) {
      setSubmitError('Lembaga tidak ditemukan.');
      return;
    }

    setSubmitError(null);
    setSubmitting(true);

    try {
      // Insert pendaftaran
      const { error } = await supabase.from('pendaftaran').insert({
        lembagaId,
        unitId: values.unitId || null,
        calonSiswaData: {
          nama: values.nama,
          tanggalLahir: values.tanggalLahir,
          jenisKelamin: values.jenisKelamin,
          alamat: values.alamat,
          asalSekolah: values.asalSekolah || null,
          kontakOrtu: {
            namaAyah: values.kontakOrtuNamaAyah || null,
            namaIbu: values.kontakOrtuNamaIbu || null,
            telepon: values.kontakOrtuTelepon,
            email: values.kontakOrtuEmail || null,
          },
        },
        status: 'pending',
      });

      if (error) {
        setSubmitError(error.message || 'Gagal mendaftar. Silakan coba lagi.');
        return;
      }

      setSuccess(true);
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : 'Terjadi kesalahan. Silakan coba lagi.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (loadingLembaga) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-teal-500 border-t-transparent" />
      </div>
    );
  }

  if (success) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-8">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-green-100">
              <CheckCircle className="h-7 w-7 text-green-600" />
            </div>
            <CardTitle className="text-2xl font-bold">Pendaftaran Berhasil</CardTitle>
            <CardDescription className="mt-2">
              Data calon siswa Anda telah berhasil dikirim. Kami akan menghubungi Anda
              untuk informasi selanjutnya.
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center">
            <Link href="/">
              <Button variant="outline">Kembali ke Beranda</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-8">
      <div className="mx-auto max-w-2xl">
        {/* Header */}
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-teal-100">
            <span className="text-2xl font-bold text-teal-700">Q</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900">
            Pendaftaran Siswa Baru
          </h1>
          <p className="mt-2 text-gray-600">
            {lembagaNama
              ? `Isi form di bawah untuk mendaftar di ${lembagaNama}`
              : 'Isi form di bawah untuk mendaftar'}
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Form Pendaftaran</CardTitle>
            <CardDescription>
              Isi data calon siswa dengan lengkap dan benar
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {submitError && (
                <div className="rounded-md bg-red-50 p-3 text-sm text-red-600">
                  {submitError}
                </div>
              )}

              {/* Data Calon Siswa */}
              <div className="space-y-4">
                <h3 className="flex items-center gap-2 text-lg font-semibold text-gray-900">
                  <Users className="h-5 w-5 text-teal-600" />
                  Data Calon Siswa
                </h3>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Nama Lengkap <span className="text-red-500">*</span>
                  </label>
                  <Input
                    {...register('nama')}
                    placeholder="Nama lengkap calon siswa"
                    className={errors.nama ? 'border-red-500' : ''}
                  />
                  {errors.nama && (
                    <p className="mt-1 text-xs text-red-500">{errors.nama.message}</p>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Tanggal Lahir <span className="text-red-500">*</span>
                    </label>
                    <Input
                      type="date"
                      {...register('tanggalLahir')}
                      className={errors.tanggalLahir ? 'border-red-500' : ''}
                    />
                    {errors.tanggalLahir && (
                      <p className="mt-1 text-xs text-red-500">{errors.tanggalLahir.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Jenis Kelamin <span className="text-red-500">*</span>
                    </label>
                    <select
                      {...register('jenisKelamin')}
                      className={`w-full rounded-md border px-3 py-2 text-sm ${
                        errors.jenisKelamin ? 'border-red-500' : 'border-gray-300'
                      }`}
                    >
                      <option value="">Pilih jenis kelamin</option>
                      <option value="L">Laki-laki</option>
                      <option value="P">Perempuan</option>
                    </select>
                    {errors.jenisKelamin && (
                      <p className="mt-1 text-xs text-red-500">{errors.jenisKelamin.message}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Alamat <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    {...register('alamat')}
                    rows={3}
                    className={`w-full rounded-md border px-3 py-2 text-sm ${
                      errors.alamat ? 'border-red-500' : 'border-gray-300'
                    }`}
                    placeholder="Alamat lengkap calon siswa"
                  />
                  {errors.alamat && (
                    <p className="mt-1 text-xs text-red-500">{errors.alamat.message}</p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Asal Sekolah
                  </label>
                  <Input
                    {...register('asalSekolah')}
                    placeholder="Asal sekolah sebelumnya (jika ada)"
                  />
                  {errors.asalSekolah && (
                    <p className="mt-1 text-xs text-red-500">{errors.asalSekolah.message}</p>
                  )}
                </div>

                {/* Unit/Pilihan Program */}
                {units.length > 0 && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Pilihan Program/Unit <span className="text-red-500">*</span>
                    </label>
                    <select
                      {...register('unitId')}
                      className={`w-full rounded-md border px-3 py-2 text-sm ${
                        errors.unitId ? 'border-red-500' : 'border-gray-300'
                      }`}
                    >
                      <option value="">-- Pilih Program --</option>
                      {units.map((u) => (
                        <option key={u.id} value={u.id}>
                          {u.nama}
                        </option>
                      ))}
                    </select>
                    {errors.unitId && (
                      <p className="mt-1 text-xs text-red-500">{errors.unitId.message}</p>
                    )}
                  </div>
                )}
              </div>

              {/* Kontak Orang Tua */}
              <div className="space-y-4 border-t pt-6">
                <h3 className="flex items-center gap-2 text-lg font-semibold text-gray-900">
                  <Phone className="h-5 w-5 text-teal-600" />
                  Kontak Orang Tua / Wali
                </h3>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Nama Ayah
                    </label>
                    <Input
                      {...register('kontakOrtuNamaAyah')}
                      placeholder="Nama ayah"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Nama Ibu
                    </label>
                    <Input
                      {...register('kontakOrtuNamaIbu')}
                      placeholder="Nama ibu"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Nomor Telepon <span className="text-red-500">*</span>
                    </label>
                    <Input
                      {...register('kontakOrtuTelepon')}
                      placeholder="08123456789"
                      className={errors.kontakOrtuTelepon ? 'border-red-500' : ''}
                    />
                    {errors.kontakOrtuTelepon && (
                      <p className="mt-1 text-xs text-red-500">{errors.kontakOrtuTelepon.message}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Email (opsional)
                    </label>
                    <Input
                      type="email"
                      {...register('kontakOrtuEmail')}
                      placeholder="email@example.com"
                    />
                    {errors.kontakOrtuEmail && (
                      <p className="mt-1 text-xs text-red-500">{errors.kontakOrtuEmail.message}</p>
                    )}
                  </div>
                </div>
              </div>

              <Button
                type="submit"
                className="w-full"
                disabled={submitting}
              >
                {submitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Mendaftarkan...
                  </>
                ) : (
                  'Daftar Sekarang'
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
