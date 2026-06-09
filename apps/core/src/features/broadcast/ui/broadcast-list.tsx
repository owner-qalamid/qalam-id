'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Plus, Eye, Trash2 } from 'lucide-react';
import { Button, Badge } from '@qalam/ui';
import { formatDate } from '@qalam/utils';
import { DataTable, type DataTableColumn } from '@qalam/ui';
import { useBroadcastList, useDeleteBroadcast } from '../logic/use-broadcast';
import { TARGET_ROLE_LABEL } from '../data/broadcast.types';
import type { BroadcastWithRelations } from '../data/broadcast.types';

export function BroadcastList() {
  const router = useRouter();
  const { data: broadcastList, isLoading } = useBroadcastList();
  const deleteBroadcast = useDeleteBroadcast();

  const columns: DataTableColumn<BroadcastWithRelations>[] = [
    {
      accessorKey: 'judul' as keyof BroadcastWithRelations,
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
      accessorKey: 'targetRole' as keyof BroadcastWithRelations,
      header: 'Target',
      cell: (row) => (
        <Badge variant="secondary">
          {TARGET_ROLE_LABEL[row.targetRole ?? ''] || row.targetRole}
        </Badge>
      ),
    },
    {
      accessorKey: 'createdAt' as keyof BroadcastWithRelations,
      header: 'Dibuat',
      cell: (row) => (
        <span className="text-sm text-gray-500">
          {formatDate(row.createdAt)}
        </span>
      ),
    },
    {
      accessorKey: 'id' as keyof BroadcastWithRelations,
      header: 'Aksi',
      cell: (row) => (
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => router.push(`/dashboard/broadcast/${row.id}`)}
          >
            <Eye className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="text-red-500 hover:text-red-700"
            onClick={() => {
              if (confirm('Hapus broadcast ini?')) {
                deleteBroadcast.mutate(row.id);
              }
            }}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-gray-900">Broadcast</h2>
          <p className="text-sm text-gray-500">
            Kirim pesan broadcast ke orang tua atau guru
          </p>
        </div>
        <Link href="/dashboard/broadcast/baru">
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Broadcast Baru
          </Button>
        </Link>
      </div>

      <DataTable
        columns={columns}
        data={broadcastList || []}
        isLoading={isLoading}
        emptyMessage="Belum ada broadcast."
      />
    </div>
  );
}
