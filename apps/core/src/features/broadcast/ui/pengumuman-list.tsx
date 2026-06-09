'use client';

import { useRouter } from 'next/navigation';
import { Eye, Send } from 'lucide-react';
import { Button, Badge } from '@qalam/ui';
import { formatDate } from '@qalam/utils';
import { DataTable, type DataTableColumn } from '@qalam/ui';
import { usePengumumanList, usePublishPengumuman } from '../logic/use-broadcast';
import type { PengumumanWithRelations } from '../data/broadcast.types';

export function PengumumanList() {
  const router = useRouter();
  const { data: pengumumanList, isLoading } = usePengumumanList();
  const publishPengumuman = usePublishPengumuman();

  const columns: DataTableColumn<PengumumanWithRelations>[] = [
    {
      accessorKey: 'judul' as keyof PengumumanWithRelations,
      header: 'Judul',
      cell: (row) => (
        <div>
          <p className="font-medium text-gray-900">{row.judul}</p>
          <p className="text-xs text-gray-500">
            {row.unit?.nama || 'Semua Unit'}
          </p>
        </div>
      ),
    },
    {
      accessorKey: 'publishedAt' as keyof PengumumanWithRelations,
      header: 'Status',
      cell: (row) =>
        row.publishedAt ? (
          <Badge variant="success">Dipublikasikan</Badge>
        ) : (
          <Badge variant="warning">Draft</Badge>
        ),
    },
    {
      accessorKey: 'createdAt' as keyof PengumumanWithRelations,
      header: 'Dibuat',
      cell: (row) => (
        <span className="text-sm text-gray-500">
          {formatDate(row.createdAt)}
        </span>
      ),
    },
    {
      accessorKey: 'id' as keyof PengumumanWithRelations,
      header: 'Aksi',
      cell: (row) => (
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => router.push(`/dashboard/pengumuman/${row.id}`)}
          >
            <Eye className="h-4 w-4" />
          </Button>
          {!row.publishedAt && (
            <Button
              variant="ghost"
              size="sm"
              className="text-teal-600 hover:text-teal-800"
              onClick={() => publishPengumuman.mutate(row.id)}
            >
              <Send className="h-4 w-4" />
            </Button>
          )}
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-lg font-semibold text-gray-900">Pengumuman</h2>
        <p className="text-sm text-gray-500">
          Daftar pengumuman internal lembaga
        </p>
      </div>

      <DataTable
        columns={columns}
        data={pengumumanList || []}
        isLoading={isLoading}
        emptyMessage="Belum ada pengumuman."
      />
    </div>
  );
}
