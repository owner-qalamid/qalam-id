'use client';

import { useRouter } from 'next/navigation';
import { ArrowLeft, Trash2 } from 'lucide-react';
import { Button, Badge, Card, CardHeader, CardTitle, CardContent } from '@qalam/ui';
import { formatDate } from '@qalam/utils';
import { useBroadcastById, useDeleteBroadcast } from '../logic/use-broadcast';
import { TARGET_ROLE_LABEL } from '../data/broadcast.types';

export function BroadcastDetail({ id }: { id: string }) {
  const router = useRouter();
  const { data: broadcast, isLoading } = useBroadcastById(id);
  const deleteBroadcast = useDeleteBroadcast();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <p className="text-gray-500">Memuat data broadcast...</p>
      </div>
    );
  }

  if (!broadcast) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <p className="text-gray-500">Broadcast tidak ditemukan</p>
        <Button
          variant="outline"
          className="mt-4"
          onClick={() => router.push('/dashboard/broadcast')}
        >
          Kembali
        </Button>
      </div>
    );
  }

  const handleDelete = () => {
    if (confirm('Hapus broadcast ini?')) {
      deleteBroadcast.mutate(broadcast.id);
      router.push('/dashboard/broadcast');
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
            <h1 className="text-2xl font-bold text-gray-900">
              {broadcast.judul}
            </h1>
            <p className="text-sm text-gray-500">
              {broadcast.unit?.nama || 'Semua Unit'}
            </p>
          </div>
        </div>

        <Button
          variant="outline"
          size="sm"
          className="text-red-500"
          onClick={handleDelete}
        >
          <Trash2 className="mr-1 h-4 w-4" />
          Hapus
        </Button>
      </div>

      {/* Info */}
      <Card>
        <CardHeader>
          <CardTitle>Informasi Broadcast</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-4">
            <div>
              <p className="text-xs text-gray-500">Target</p>
              <Badge variant="secondary">
                {TARGET_ROLE_LABEL[broadcast.targetRole ?? ''] || broadcast.targetRole}
              </Badge>
            </div>
            <div>
              <p className="text-xs text-gray-500">Tanggal Dikirim</p>
              <p className="font-medium">
                {formatDate(broadcast.createdAt)}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Isi */}
      <Card>
        <CardHeader>
          <CardTitle>Isi Pesan</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="whitespace-pre-wrap rounded-lg bg-gray-50 p-4 text-sm text-gray-700">
            {broadcast.isi}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
