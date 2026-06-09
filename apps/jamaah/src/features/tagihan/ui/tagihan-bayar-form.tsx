'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  Button,
  Input,
} from '@qalam/ui';
import { Loader2, Upload } from 'lucide-react';
import { formatCurrency } from '@qalam/utils';
import { bayarTagihanSchema, type BayarTagihanInput } from '../logic/tagihan.schema';
import { useBayarTagihan } from '../logic/use-tagihan';

interface TagihanBayarFormProps {
  tagihanId: string;
  sisa: number;
  onClose: () => void;
  onSuccess: () => void;
}

export default function TagihanBayarForm({ tagihanId, sisa, onClose, onSuccess }: TagihanBayarFormProps) {
  const bayarMutation = useBayarTagihan();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<BayarTagihanInput>({
    resolver: zodResolver(bayarTagihanSchema),
    defaultValues: {
      jumlah: sisa,
      metode: 'transfer',
      tanggal: new Date().toISOString().split('T')[0],
      buktiUrl: '',
    },
  });

  async function onSubmit(data: BayarTagihanInput) {
    try {
      await bayarMutation.mutateAsync({
        tagihanId,
        jumlah: data.jumlah,
        metode: data.metode,
        tanggal: data.tanggal,
        buktiUrl: data.buktiUrl || undefined,
      });
      onSuccess();
    } catch (error) {
      console.error('Gagal melakukan pembayaran:', error);
    }
  }

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Bayar Tagihan</DialogTitle>
          <DialogDescription>
            Sisa tagihan: <span className="font-bold text-red-600">{formatCurrency(sisa)}</span>
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Jumlah */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Jumlah Pembayaran
            </label>
            <Input
              type="number"
              {...register('jumlah')}
              placeholder="Masukkan jumlah"
              className={errors.jumlah ? 'border-red-500' : ''}
            />
            {errors.jumlah && (
              <p className="text-xs text-red-500 mt-1">{errors.jumlah.message}</p>
            )}
            <p className="text-xs text-gray-400 mt-1">
              Minimal Rp1.000. Sisa: {formatCurrency(sisa)}
            </p>
          </div>

          {/* Metode */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Metode Pembayaran
            </label>
            <select
              {...register('metode')}
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <option value="tunai">Tunai</option>
              <option value="transfer">Transfer</option>
              <option value="qris">QRIS</option>
              <option value="edc">EDC</option>
            </select>
            {errors.metode && (
              <p className="text-xs text-red-500 mt-1">{errors.metode.message}</p>
            )}
          </div>

          {/* Tanggal */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Tanggal Pembayaran
            </label>
            <Input
              type="date"
              {...register('tanggal')}
              className={errors.tanggal ? 'border-red-500' : ''}
            />
            {errors.tanggal && (
              <p className="text-xs text-red-500 mt-1">{errors.tanggal.message}</p>
            )}
          </div>

          {/* Bukti URL */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Bukti Pembayaran (URL)
            </label>
            <div className="flex gap-2">
              <Input
                type="url"
                {...register('buktiUrl')}
                placeholder="https://... (opsional)"
                className={`flex-1 ${errors.buktiUrl ? 'border-red-500' : ''}`}
              />
              <Button type="button" variant="outline" size="icon" className="flex-shrink-0">
                <Upload className="w-4 h-4" />
              </Button>
            </div>
            {errors.buktiUrl && (
              <p className="text-xs text-red-500 mt-1">{errors.buktiUrl.message}</p>
            )}
            <p className="text-xs text-gray-400 mt-1">
              Upload bukti ke cloud & tempel URL-nya (sementara)
            </p>
          </div>

          {/* Submit */}
          <div className="flex gap-3 pt-2">
            <Button
              type="button"
              variant="outline"
              className="flex-1"
              onClick={onClose}
              disabled={isSubmitting}
            >
              Batal
            </Button>
            <Button
              type="submit"
              className="flex-1"
              disabled={isSubmitting || bayarMutation.isPending}
            >
              {bayarMutation.isPending ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Memproses...
                </>
              ) : (
                'Bayar Sekarang'
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
