'use client';

import { useRouter } from 'next/navigation';
import { ArrowLeft, Check, X } from 'lucide-react';
import { Button, Badge, Card, CardHeader, CardTitle, CardContent } from '@qalam/ui';
import { formatCurrency, formatDate } from '@qalam/utils';
import { useDonasiById, useUpdateDonasiStatus, useDeleteDonasi } from '../logic/use-donasi';
import { STATUS_DONASI_LABEL, STATUS_DONASI_VARIANT } from '../data/donasi.types';

export function DonasiDetail({ id }: { id: string }) {
  const router = useRouter();
  const { data: donasi, isLoading } = useDonasiById(id);
  const updateStatus = useUpdateDonasiStatus();
  const deleteDonasi = useDeleteDonasi();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <p className="text-gray-500">Memuat data donasi...</p>
      </div>
    );
  }

  if (!donasi) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <p className="text-gray-500">Donasi tidak ditemukan</p>
        <Button
          variant="outline"
          className="mt-4"
          onClick={() => router.push('/dashboard/donasi')}
        >
          Kembali
        </Button>
      </div>
    );
  }

  const handleDelete = () => {
    if (confirm('Hapus donasi ini?')) {
      deleteDonasi.mutate(donasi.id);
      router.push('/dashboard/donasi');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="sm" onClick={() => router.back()}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Detail Donasi</h1>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {donasi.status === 'pending' && (
            <>
              <Button
                size="sm"
                className="bg-green-600 hover:bg-green-700"
                onClick={() => updateStatus.mutate({ id: donasi.id, status: 'diterima' })}
              >
                <Check className="mr-1 h-4 w-4" />
                Terima
              </Button>
              <Button
                size="sm"
                variant="destructive"
                onClick={() => updateStatus.mutate({ id: donasi.id, status: 'ditolak' })}
              >
                <X className="mr-1 h-4 w-4" />
                Tolak
              </Button>
            </>
          )}
          <Button
            variant="outline"
            size="sm"
            className="text-red-500"
            onClick={handleDelete}
          >
            Hapus
          </Button>
        </div>
      </div>

      {/* Info Donasi */}
      <Card>
        <CardHeader>
          <CardTitle>Informasi Donasi</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
            <div>
              <p className="text-xs text-gray-500">Tanggal</p>
              <p className="font-medium">{formatDate(donasi.tanggal)}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Status</p>
              <Badge variant={STATUS_DONASI_VARIANT[donasi.status] || 'secondary'}>
                {STATUS_DONASI_LABEL[donasi.status] || donasi.status}
              </Badge>
            </div>
            <div>
              <p className="text-xs text-gray-500">Donatur</p>
              <p className="font-medium">
                {donasi.donaturUserId || 'Anonim'}
              </p>
            </div>
            <div className="col-span-2">
              <p className="text-xs text-gray-500">Jumlah Donasi</p>
              <p className="text-2xl font-bold text-teal-600">
                {formatCurrency(donasi.jumlah)}
              </p>
            </div>
          </div>

          {donasi.keterangan && (
            <div className="mt-4 border-t pt-4">
              <p className="text-xs text-gray-500">Keterangan</p>
              <p className="mt-1 text-sm text-gray-700">{donasi.keterangan}</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
