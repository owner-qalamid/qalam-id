'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button, Input } from '@qalam/ui';
import {
  siswaFormSchema,
  type SiswaFormValues,
} from '../logic/siswa.schema';
import { useCreateSiswa, useUpdateSiswa } from '../logic/use-siswa';
import { useTenant } from '@/lib/tenant-context';
import { useRouter } from 'next/navigation';
import { Loader2, Save, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import type { Siswa } from '@qalam/database';

interface SiswaFormProps {
  siswa?: Siswa;
  isEdit?: boolean;
}

export default function SiswaForm({ siswa, isEdit }: SiswaFormProps) {
  const router = useRouter();
  const { units } = useTenant();
  const unitId = units[0]?.id || '';
  const createSiswa = useCreateSiswa();
  const updateSiswa = useUpdateSiswa();
  const isPending = createSiswa.isPending || updateSiswa.isPending;

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SiswaFormValues>({
    resolver: zodResolver(siswaFormSchema),
    defaultValues: {
      nama: siswa?.nama || '',
      nis: siswa?.nis || '',
      tanggalLahir: siswa?.tanggalLahir || '',
      jenisKelamin: (siswa?.jenisKelamin as 'L' | 'P') || undefined,
      status: (siswa?.status as SiswaFormValues['status']) || 'aktif',
    },
  });

  const onSubmit = async (values: SiswaFormValues) => {
    if (isEdit && siswa) {
      await updateSiswa.mutateAsync({
        id: siswa.id,
        data: {
          ...values,
          nis: values.nis || null,
          tanggalLahir: values.tanggalLahir || null,
        },
      });
      router.push(`/dashboard/siswa/${siswa.id}`);
    } else {
      await createSiswa.mutateAsync({
        unitId,
        ...values,
        nis: values.nis || null,
        tanggalLahir: values.tanggalLahir || null,
      });
      router.push('/dashboard/siswa');
    }
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="flex items-center gap-4">
        <Link
          href={siswa ? `/dashboard/siswa/${siswa.id}` : '/dashboard/siswa'}
        >
          <Button variant="ghost" size="sm">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            {isEdit ? 'Edit Siswa' : 'Tambah Siswa Baru'}
          </h1>
          <p className="text-sm text-gray-500">
            {isEdit
              ? 'Perbarui data siswa'
              : 'Isi form untuk menambahkan siswa baru'}
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="rounded-lg border bg-white p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Nama Lengkap <span className="text-red-500">*</span>
            </label>
            <Input
              {...register('nama')}
              placeholder="Masukkan nama lengkap"
            />
            {errors.nama && (
              <p className="mt-1 text-xs text-red-500">
                {errors.nama.message}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              NIS
            </label>
            <Input
              {...register('nis')}
              placeholder="Nomor Induk Siswa"
            />
            {errors.nis && (
              <p className="mt-1 text-xs text-red-500">
                {errors.nis.message}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Tanggal Lahir
            </label>
            <Input
              type="date"
              {...register('tanggalLahir')}
            />
            {errors.tanggalLahir && (
              <p className="mt-1 text-xs text-red-500">
                {errors.tanggalLahir.message}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Jenis Kelamin
            </label>
            <select
              {...register('jenisKelamin')}
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
            >
              <option value="">Pilih jenis kelamin</option>
              <option value="L">Laki-laki</option>
              <option value="P">Perempuan</option>
            </select>
            {errors.jenisKelamin && (
              <p className="mt-1 text-xs text-red-500">
                {errors.jenisKelamin.message}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Status
            </label>
            <select
              {...register('status')}
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
            >
              <option value="aktif">Aktif</option>
              <option value="alumni">Alumni</option>
              <option value="keluar">Keluar</option>
              <option value="lulus">Lulus</option>
            </select>
            {errors.status && (
              <p className="mt-1 text-xs text-red-500">
                {errors.status.message}
              </p>
            )}
          </div>
        </div>

        <div className="flex justify-end gap-3">
          <Link
            href={siswa ? `/dashboard/siswa/${siswa.id}` : '/dashboard/siswa'}
          >
            <Button type="button" variant="outline">
              Batal
            </Button>
          </Link>
          <Button type="submit" disabled={isPending}>
            {isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Menyimpan...
              </>
            ) : (
              <>
                <Save className="mr-2 h-4 w-4" />
                Simpan
              </>
            )}
          </Button>
        </div>
      </form>
    </div>
  );
}
