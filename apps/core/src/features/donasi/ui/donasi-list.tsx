'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Plus, Eye, Check, X, Trash2 } from 'lucide-react';
import { Button, Badge, cn } from '@qalam/ui';
import { formatCurrency, formatDate } from '@qalam/utils';
import { DataTable, type DataTableColumn } from '@qalam/ui';
import { useDonasiList, useUpdateDonasiStatus, useDeleteDonasi } from '../logic/use-donasi';
import { STATUS_DONASI_LABEL, STATUS_DONASI_VARIANT } from '../data/donasi.types';
import type { DonasiWithRelations } from '../data/donasi.types';

export function DonasiList() {
  const router = useRouter();
  const { data: donasiList, isLoading } = useDonasiList();
  const updateStatus = useUpdateDonasiStatus();
  const deleteDonasi = useDeleteDonasi();

  const columns: DataTableColumn<DonasiWithRelations>[] = [
    {
      accessorKey: 'tanggal' as keyof DonasiWithRelations,
      header: 'Tanggal',
      cell: (row) => (
        <span className="text-sm">{formatDate(row.tanggal)}</span>
      ),
    },
    {
      accessorKey: 'donaturUserId' as keyof DonasiWithRelations,
      header: 'Donatur',
      cell: (row) => (
        <span>{row.donaturUserId ? row.donaturUserId.slice(0, 8) + '...' : 'Anonim'}</span>
      ),
    },
    {
      accessorKey: 'jumlah' as keyof DonasiWithRelations,
      header: 'Jumlah',
      cell: (row) => (
        <span className="font-medium">{formatCurrency(row.jumlah)}</span>
      ),
    },
    {
      accessorKey: 'keterangan' as keyof DonasiWithRelations,
      header: 'Keterangan',
      cell: (row) => (
        <span className="max-w-[200px] truncate text-sm text-gray-500">
          {row.keterangan || '-'}
        </span>
      ),
    },
    {
      accessorKey: 'status' as keyof DonasiWithRelations,
      header: 'Status',
      cell: (row) => (
        <Badge variant={STATUS_DONASI_VARIANT[row.status] || 'secondary'}>
          {STATUS_DONASI_LABEL[row.status] || row.status}
        </Badge>
      ),
    },
    {
      accessorKey: 'id' as keyof DonasiWithRelations,
      header: 'Aksi',
      cell: (row) => (
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => router.push(`/dashboard/donasi/${row.id}`)}
          >
            <Eye className="h-4 w-4" />
          </Button>
          {row.status === 'pending' && (
            <>
              <Button
                variant="ghost"
                size="sm"
                className="text-green-500 hover:text-green-700"
                onClick={() => updateStatus.mutate({ id: row.id, status: 'diterima' })}
              >
                <Check className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="text-red-500 hover:text-red-700"
                onClick={() => updateStatus.mutate({ id: row.id, status: 'ditolak' })}
              >
                <X className="h-4 w-4" />
              </Button>
            </>
          )}
          <Button
            variant="ghost"
            size="sm"
            className="text-gray-400 hover:text-red-600"
            onClick={() => {
              if (confirm('Hapus donasi ini?')) {
                deleteDonasi.mutate(row.id);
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
          <h2 className="text-lg font-semibold text-gray-900">Daftar Donasi</h2>
          <p className="text-sm text-gray-500">
            Kelola donasi yang masuk
          </p>
        </div>
        <Link href="/dashboard/donasi/baru">
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Donasi Baru
          </Button>
        </Link>
      </div>

      <DataTable
        columns={columns}
        data={donasiList || []}
        isLoading={isLoading}
        emptyMessage="Belum ada donasi."
      />
    </div>
  );
}
