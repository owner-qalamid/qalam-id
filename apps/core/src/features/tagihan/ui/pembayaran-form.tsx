'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button, Input, Card, CardHeader, CardTitle, CardContent } from '@qalam/ui';
import { useCreatePembayaran } from '../logic/use-tagihan';
import { pembayaranSchema, type PembayaranSchema } from '../logic/tagihan.schema';
import { METODE_PEMBAYARAN_LABEL } from '../data/tagihan.types';
import { formatCurrency } from '@qalam/utils';

interface PembayaranFormProps {
  tagihanId: string;
  sisaTagihan: number;
  onClose: () => void;
}

export function PembayaranForm({ tagihanId, sisaTagihan, onClose }: PembayaranFormProps) {
  const createPembayaran = useCreatePembayaran();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<PembayaranSchema>({
    resolver: zodResolver(pembayaranSchema),
    defaultValues: {
      tagihanId,
      tanggal: new Date().toISOString().split('T')[0],
      jumlah: sisaTagihan,
      metode: 'tunai',
    },
  });

  const jumlah = watch('jumlah');

  const onSubmit = async (data: PembayaranSchema) => {
    try {
      await createPembayaran.mutateAsync(data);
      onClose();
    } catch {
      // Error handled by mutation
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Catat Pembayaran</CardTitle>
          <p className="text-sm text-gray-500">
            Sisa tagihan: {formatCurrency(sisaTagihan)}
          </p>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {/* Tanggal */}
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Tanggal Pembayaran
              </label>
              <Input type="date" {...register('tanggal')} />
              {errors.tanggal && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.tanggal.message}
                </p>
              )}
            </div>

            {/* Metode */}
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Metode Pembayaran
              </label>
              <select
                {...register('metode')}
                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
              >
                {Object.entries(METODE_PEMBAYARAN_LABEL).map(
                  ([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ),
                )}
              </select>
            </div>

            {/* Jumlah */}
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Jumlah Dibayar (Rp)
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
              {jumlah !== undefined && jumlah > sisaTagihan && (
                <p className="mt-1 text-xs text-amber-500">
                  Jumlah melebihi sisa tagihan ({formatCurrency(sisaTagihan)})
                </p>
              )}
            </div>

            {/* Bukti URL */}
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                URL Bukti Pembayaran (opsional)
              </label>
              <Input
                type="url"
                placeholder="https://..."
                {...register('buktiUrl')}
              />
              {errors.buktiUrl && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.buktiUrl.message}
                </p>
              )}
            </div>

            <div className="flex items-center gap-3 pt-2">
              <Button
                type="submit"
                disabled={isSubmitting || createPembayaran.isPending}
              >
                {createPembayaran.isPending
                  ? 'Menyimpan...'
                  : 'Simpan Pembayaran'}
              </Button>
              <Button type="button" variant="outline" onClick={onClose}>
                Batal
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
