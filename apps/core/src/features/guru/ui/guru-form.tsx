'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button, Input } from '@qalam/ui';
import { guruFormSchema, type GuruFormValues } from '../logic/guru.schema';
import { useCreateGuru, useUpdateGuru } from '../logic/use-guru';
import { useTenant } from '@/lib/tenant-context';
import { useRouter } from 'next/navigation';
import { Loader2, Save, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import type { Guru } from '@qalam/database';

interface GuruFormProps {
  guru?: Guru;
  isEdit?: boolean;
}

export default function GuruForm({ guru, isEdit }: GuruFormProps) {
  const router = useRouter();
  const { units } = useTenant();
  const unitId = units[0]?.id || '';
  const createGuru = useCreateGuru();
  const updateGuru = useUpdateGuru();
  const isPending = createGuru.isPending || updateGuru.isPending;

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<GuruFormValues>({
    resolver: zodResolver(guruFormSchema),
    defaultValues: {
      nama: guru?.nama || '',
      mataPelajaran: guru?.mataPelajaran || '',
    },
  });

  const onSubmit = async (values: GuruFormValues) => {
    if (isEdit && guru) {
      await updateGuru.mutateAsync({
        id: guru.id,
        data: {
          ...values,
          mataPelajaran: values.mataPelajaran || null,
        },
      });
      router.push(`/dashboard/guru/${guru.id}`);
    } else {
      await createGuru.mutateAsync({
        unitId,
        ...values,
        mataPelajaran: values.mataPelajaran || null,
      });
      router.push('/dashboard/guru');
    }
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="flex items-center gap-4">
        <Link href={guru ? `/dashboard/guru/${guru.id}` : '/dashboard/guru'}>
          <Button variant="ghost" size="sm">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            {isEdit ? 'Edit Guru' : 'Tambah Guru Baru'}
          </h1>
          <p className="text-sm text-gray-500">
            {isEdit ? 'Perbarui data guru' : 'Isi form untuk menambahkan guru baru'}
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
              placeholder="Masukkan nama lengkap guru"
            />
            {errors.nama && (
              <p className="mt-1 text-xs text-red-500">{errors.nama.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Mata Pelajaran
            </label>
            <Input
              {...register('mataPelajaran')}
              placeholder="Misal: Matematika, Bahasa Indonesia"
            />
            {errors.mataPelajaran && (
              <p className="mt-1 text-xs text-red-500">
                {errors.mataPelajaran.message}
              </p>
            )}
          </div>
        </div>

        <div className="flex justify-end gap-3">
          <Link href={guru ? `/dashboard/guru/${guru.id}` : '/dashboard/guru'}>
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
