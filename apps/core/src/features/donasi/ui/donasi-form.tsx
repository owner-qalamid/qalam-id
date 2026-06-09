'use client';

import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button, Input, Card, CardHeader, CardTitle, CardContent } from '@qalam/ui';
import { useTenant } from '@/lib/tenant-context';
import { useCreateDonasi } from '../logic/use-donasi';
import { donasiSchema, type DonasiSchema } from '../logic/donasi.schema';

export function DonasiForm() {
  const router = useRouter();
  const { lembagaId, units } = useTenant();
  const createDonasi = useCreateDonasi();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<DonasiSchema>({
    resolver: zodResolver(donasiSchema),
    defaultValues: {
      tanggal: new Date().toISOString().split('T')[0],
      jumlah: 0,
    },
  });

  const onSubmit = async (data: DonasiSchema) => {
    try {
      await createDonasi.mutateAsync({
        ...data,
        lembagaId: lembagaId!,
        unitId: data.unitId || undefined,
        donaturUserId: data.donaturUserId || undefined,
        status: 'pending',
      });
      router.push('/dashboard/donasi');
    } catch {
      // Error handled by mutation
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Catat Donasi Baru</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Unit */}
          {units.length > 0 && (
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Unit (opsional)
              </label>
              <select
                {...register('unitId')}
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
              >
                <option value="">-- Semua Unit --</option>
                {units.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.nama}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Tanggal */}
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Tanggal Donasi
            </label>
            <Input type="date" {...register('tanggal')} />
            {errors.tanggal && (
              <p className="mt-1 text-xs text-red-500">
                {errors.tanggal.message}
              </p>
            )}
          </div>

          {/* Jumlah */}
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Jumlah Donasi (Rp)
            </label>
            <Input
              type="number"
              min={0}
              placeholder="0"
              {...register('jumlah', { valueAsNumber: true })}
            />
            {errors.jumlah && (
              <p className="mt-1 text-xs text-red-500">
                {errors.jumlah.message}
              </p>
            )}
          </div>

          {/* Keterangan */}
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Keterangan (opsional)
            </label>
            <textarea
              {...register('keterangan')}
              rows={3}
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
              placeholder="Catatan donasi..."
            />
            {errors.keterangan && (
              <p className="mt-1 text-xs text-red-500">
                {errors.keterangan.message}
              </p>
            )}
          </div>

          <div className="flex items-center gap-3 pt-2">
            <Button type="submit" disabled={isSubmitting || createDonasi.isPending}>
              {createDonasi.isPending ? 'Menyimpan...' : 'Simpan Donasi'}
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
