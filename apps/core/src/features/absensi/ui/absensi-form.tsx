'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button, Input } from '@qalam/ui';
import {
  absensiFormSchema,
  type AbsensiFormValues,
} from '../logic/absensi.schema';
import { useCreateAbsensi, useUpdateAbsensi } from '../logic/use-absensi';
import { useTenant } from '@/lib/tenant-context';
import { useRouter } from 'next/navigation';
import { Loader2, Save, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import type { Absensi } from '@qalam/database';

interface AbsensiFormProps {
  absensi?: Absensi;
  isEdit?: boolean;
  siswaId?: string;
  kelasId?: string;
}

export default function AbsensiForm({ absensi, isEdit, siswaId, kelasId }: AbsensiFormProps) {
  const router = useRouter();
  const { units } = useTenant();
  const createAbsensi = useCreateAbsensi();
  const updateAbsensi = useUpdateAbsensi();
  const isPending = createAbsensi.isPending || updateAbsensi.isPending;

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AbsensiFormValues>({
    resolver: zodResolver(absensiFormSchema),
    defaultValues: {
      siswaId: siswaId || absensi?.siswaId || '',
      kelasId: kelasId || absensi?.kelasId || '',
      tanggal: absensi?.tanggal || '',
      status: (absensi?.status as 'hadir' | 'sakit' | 'izin' | 'alpha') || 'hadir',
      keterangan: absensi?.keterangan || '',
    },
  });

  const onSubmit = async (values: AbsensiFormValues) => {
    if (isEdit && absensi) {
      await updateAbsensi.mutateAsync({
        id: absensi.id,
        data: {
          status: values.status,
          keterangan: values.keterangan || null,
        },
      });
      router.push('/dashboard/absensi');
    } else {
      await createAbsensi.mutateAsync({
        siswaId: values.siswaId,
        kelasId: values.kelasId,
        tanggal: values.tanggal,
        status: values.status,
        keterangan: values.keterangan || null,
      });
      router.push('/dashboard/absensi');
    }
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/dashboard/absensi">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            {isEdit ? 'Edit Absensi' : 'Absensi Per Siswa'}
          </h1>
          <p className="text-sm text-gray-500">
            {isEdit ? 'Perbarui data absensi' : 'Catat absensi untuk satu siswa'}
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="rounded-lg border bg-white p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Siswa <span className="text-red-500">*</span>
            </label>
            <Input
              {...register('siswaId')}
              placeholder="ID Siswa"
            />
            {errors.siswaId && (
              <p className="mt-1 text-xs text-red-500">{errors.siswaId.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Kelas <span className="text-red-500">*</span>
            </label>
            <Input
              {...register('kelasId')}
              placeholder="ID Kelas"
            />
            {errors.kelasId && (
              <p className="mt-1 text-xs text-red-500">{errors.kelasId.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Tanggal <span className="text-red-500">*</span>
            </label>
            <Input
              type="date"
              {...register('tanggal')}
            />
            {errors.tanggal && (
              <p className="mt-1 text-xs text-red-500">{errors.tanggal.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Status <span className="text-red-500">*</span>
            </label>
            <select
              {...register('status')}
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
            >
              <option value="hadir">Hadir</option>
              <option value="sakit">Sakit</option>
              <option value="izin">Izin</option>
              <option value="alpha">Alpha</option>
            </select>
            {errors.status && (
              <p className="mt-1 text-xs text-red-500">{errors.status.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Keterangan
            </label>
            <textarea
              {...register('keterangan')}
              rows={3}
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
              placeholder="Opsional"
            />
            {errors.keterangan && (
              <p className="mt-1 text-xs text-red-500">{errors.keterangan.message}</p>
            )}
          </div>
        </div>

        <div className="flex justify-end gap-3">
          <Link href="/dashboard/absensi">
            <Button type="button" variant="outline">Batal</Button>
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
