'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button, Input } from '@qalam/ui';
import { kelasFormSchema, type KelasFormValues } from '../logic/kelas.schema';
import { useCreateKelas, useUpdateKelas, useGuruOptionList } from '../logic/use-kelas';
import { useTenant } from '@/lib/tenant-context';
import { useRouter } from 'next/navigation';
import { Loader2, Save, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import type { Kelas } from '@qalam/database';

interface KelasFormProps {
  kelas?: Kelas;
  isEdit?: boolean;
}

export default function KelasForm({ kelas, isEdit }: KelasFormProps) {
  const router = useRouter();
  const { units } = useTenant();
  const unitId = units[0]?.id || '';
  const createKelas = useCreateKelas();
  const updateKelas = useUpdateKelas();
  const { data: guruOptions } = useGuruOptionList(unitId);
  const isPending = createKelas.isPending || updateKelas.isPending;

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<KelasFormValues>({
    resolver: zodResolver(kelasFormSchema),
    defaultValues: {
      nama: kelas?.nama || '',
      tahunAjar: kelas?.tahunAjar || '',
      waliKelasGuruId: kelas?.waliKelasGuruId || '',
    },
  });

  const onSubmit = async (values: KelasFormValues) => {
    if (isEdit && kelas) {
      await updateKelas.mutateAsync({
        id: kelas.id,
        data: {
          ...values,
          waliKelasGuruId: values.waliKelasGuruId || null,
        },
      });
      router.push(`/dashboard/kelas/${kelas.id}`);
    } else {
      await createKelas.mutateAsync({
        unitId,
        ...values,
        waliKelasGuruId: values.waliKelasGuruId || null,
      });
      router.push('/dashboard/kelas');
    }
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="flex items-center gap-4">
        <Link href={kelas ? `/dashboard/kelas/${kelas.id}` : '/dashboard/kelas'}>
          <Button variant="ghost" size="sm">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            {isEdit ? 'Edit Kelas' : 'Tambah Kelas Baru'}
          </h1>
          <p className="text-sm text-gray-500">
            {isEdit ? 'Perbarui data kelas' : 'Isi form untuk menambahkan kelas baru'}
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="rounded-lg border bg-white p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Nama Kelas <span className="text-red-500">*</span>
            </label>
            <Input
              {...register('nama')}
              placeholder="Misal: 7A, 8B, Kelas 1"
            />
            {errors.nama && (
              <p className="mt-1 text-xs text-red-500">{errors.nama.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Tahun Ajar <span className="text-red-500">*</span>
            </label>
            <Input
              {...register('tahunAjar')}
              placeholder="Misal: 2025/2026"
            />
            {errors.tahunAjar && (
              <p className="mt-1 text-xs text-red-500">
                {errors.tahunAjar.message}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Wali Kelas
            </label>
            <select
              {...register('waliKelasGuruId')}
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
            >
              <option value="">Pilih wali kelas</option>
              {(guruOptions || []).map((g) => (
                <option key={g.id} value={g.id}>
                  {g.nama}
                </option>
              ))}
            </select>
            {errors.waliKelasGuruId && (
              <p className="mt-1 text-xs text-red-500">
                {errors.waliKelasGuruId.message}
              </p>
            )}
          </div>
        </div>

        <div className="flex justify-end gap-3">
          <Link href={kelas ? `/dashboard/kelas/${kelas.id}` : '/dashboard/kelas'}>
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
