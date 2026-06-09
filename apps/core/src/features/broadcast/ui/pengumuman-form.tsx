'use client';

import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button, Input, Card, CardHeader, CardTitle, CardContent } from '@qalam/ui';
import { useTenant } from '@/lib/tenant-context';
import { useCreatePengumuman } from '../logic/use-broadcast';
import { pengumumanSchema, type PengumumanSchema } from '../logic/broadcast.schema';

export function PengumumanForm() {
  const router = useRouter();
  const { units } = useTenant();
  const createPengumuman = useCreatePengumuman();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<PengumumanSchema>({
    resolver: zodResolver(pengumumanSchema),
    defaultValues: {
      unitId: units.length === 1 ? units[0].id : '',
    },
  });

  const onSubmit = async (data: PengumumanSchema) => {
    try {
      await createPengumuman.mutateAsync(data);
      router.push('/dashboard/broadcast');
    } catch {
      // Error handled by mutation
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Pengumuman Baru</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Unit */}
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Unit
            </label>
            <select
              {...register('unitId')}
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
            >
              <option value="">-- Pilih Unit --</option>
              {units.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.nama}
                </option>
              ))}
            </select>
            {errors.unitId && (
              <p className="mt-1 text-xs text-red-500">
                {errors.unitId.message}
              </p>
            )}
          </div>

          {/* Judul */}
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Judul Pengumuman
            </label>
            <Input
              type="text"
              placeholder="Contoh: Jadwal Ujian Semester"
              {...register('judul')}
            />
            {errors.judul && (
              <p className="mt-1 text-xs text-red-500">
                {errors.judul.message}
              </p>
            )}
          </div>

          {/* Isi */}
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Isi Pengumuman
            </label>
            <textarea
              {...register('isi')}
              rows={6}
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
              placeholder="Tulis pengumuman di sini..."
            />
            {errors.isi && (
              <p className="mt-1 text-xs text-red-500">
                {errors.isi.message}
              </p>
            )}
          </div>

          <div className="flex items-center gap-3 pt-2">
            <Button type="submit" disabled={isSubmitting || createPengumuman.isPending}>
              {createPengumuman.isPending ? 'Menyimpan...' : 'Simpan Pengumuman'}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => router.back()}
            >
              Batal
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
