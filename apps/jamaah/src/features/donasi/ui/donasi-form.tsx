'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button, Input, Card, CardHeader, CardTitle, CardContent } from '@qalam/ui';
import { useCreateDonasi } from '../logic/use-donasi';
import { donasiSchema, type DonasiFormValues } from '../logic/donasi.schema';
import { useTenant } from '@/lib/tenant-context';
import { useAuth } from '@/lib/auth-context';
import { formatCurrency } from '@qalam/utils';
import { HandCoins } from 'lucide-react';

interface DonasiFormProps {
  units?: { id: string; nama: string }[];
}

export default function DonasiForm({ units = [] }: DonasiFormProps) {
  const { lembagaId } = useTenant();
  const { user } = useAuth();
  const createDonasi = useCreateDonasi();
  const [preview, setPreview] = useState<number | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<DonasiFormValues>({
    resolver: zodResolver(donasiSchema),
    defaultValues: {
      jumlah: undefined,
      tanggal: new Date().toISOString().split('T')[0],
      keterangan: '',
      unitId: '',
    },
  });

  const watchedJumlah = watch('jumlah');

  const onSubmit = async (data: DonasiFormValues) => {
    try {
      await createDonasi.mutateAsync({
        lembagaId: lembagaId!,
        unitId: data.unitId || null,
        donaturUserId: user?.id || null,
        jumlah: data.jumlah,
        tanggal: data.tanggal,
        keterangan: data.keterangan || null,
      });
      console.log('Donasi berhasil disimpan');
      reset();
      setPreview(null);
    } catch (error) {
      console.error('Gagal menyimpan donasi:', error);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <HandCoins className="h-5 w-5 text-emerald-600" />
          Form Donasi
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Nama Donatur */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Nama Donatur
            </label>
            <Input
              value={user?.user_metadata?.nama || 'Guest'}
              disabled
              className="bg-gray-50"
            />
          </div>

          {/* Jumlah Donasi */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Jumlah Donasi
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">
                Rp
              </span>
              <input
                type="number"
                {...register('jumlah', { valueAsNumber: true })}
                placeholder="10000"
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
                onChange={(e) => {
                  const val = parseInt(e.target.value);
                  setPreview(isNaN(val) ? null : val);
                  register('jumlah').onChange(e);
                }}
              />
            </div>
            {errors.jumlah && (
              <p className="text-red-500 text-sm mt-1">{errors.jumlah.message}</p>
            )}
            {preview && preview >= 1000 && (
              <p className="text-emerald-600 text-sm mt-1">
                Preview: {formatCurrency(preview)}
              </p>
            )}
          </div>

          {/* Tanggal */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Tanggal
            </label>
            <input
              type="date"
              {...register('tanggal')}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
            />
            {errors.tanggal && (
              <p className="text-red-500 text-sm mt-1">{errors.tanggal.message}</p>
            )}
          </div>

          {/* Unit Tujuan */}
          {units.length > 0 && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Unit Tujuan (opsional)
              </label>
              <select
                {...register('unitId')}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none bg-white"
              >
                <option value="">Semua Unit</option>
                {units.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.nama}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Keterangan */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Keterangan (opsional)
            </label>
            <textarea
              {...register('keterangan')}
              rows={3}
              placeholder="Catatan donasi..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none resize-none"
            />
          </div>

          <Button
            type="submit"
            disabled={isSubmitting || createDonasi.isPending}
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white"
          >
            {createDonasi.isPending ? 'Menyimpan...' : 'Kirim Donasi'}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
