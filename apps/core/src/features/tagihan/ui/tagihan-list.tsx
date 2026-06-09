'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Plus, Eye, Trash2 } from 'lucide-react';
import { Button, Badge, cn } from '@qalam/ui';
import { formatCurrency } from '@qalam/utils';
import { DataTable, type DataTableColumn } from '@qalam/ui';
import { useTagihanList, useDeleteTagihan } from '../logic/use-tagihan';
import { JENIS_TAGIHAN_LABEL, STATUS_TAGIHAN_LABEL } from '../data/tagihan.types';
import type { TagihanWithRelations } from '../data/tagihan.types';

const statusVariant = (status: string) => {
  switch (status) {
    case 'lunas':
      return 'success' as const;
    case 'belum_lunas':
      return 'destructive' as const;
    case 'angsuran':
      return 'warning' as const;
    default:
      return 'secondary' as const;
  }
};

export function TagihanList() {
  const router = useRouter();
  const { data: tagihanList, isLoading } = useTagihanList();
  const deleteTagihan = useDeleteTagihan();

  const columns: DataTableColumn<TagihanWithRelations>[] = [
    {
      accessorKey: 'siswa' as keyof TagihanWithRelations,
      header: 'Siswa',
      cell: (row) =>
        row.siswa ? (
          <div>
            <p className="font-medium text-gray-900">{row.siswa.nama}</p>
            <p className="text-xs text-gray-500">{row.siswa.nis}</p>
          </div>
        ) : (
          <span className="text-gray-400">-</span>
        ),
    },
    {
      accessorKey: 'jenis' as keyof TagihanWithRelations,
      header: 'Jenis',
      cell: (row) => JENIS_TAGIHAN_LABEL[row.jenis] || row.jenis,
    },
    {
      accessorKey: 'bulan' as keyof TagihanWithRelations,
      header: 'Periode',
      cell: (row) => {
        const months = [
          'Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun',
          'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des',
        ];
        return `${months[row.bulan - 1]} ${row.tahun}`;
      },
    },
    {
      accessorKey: 'jumlah' as keyof TagihanWithRelations,
      header: 'Jumlah',
      cell: (row) => (
        <span className="font-medium">{formatCurrency(row.jumlah)}</span>
      ),
    },
    {
      accessorKey: 'status' as keyof TagihanWithRelations,
      header: 'Status',
      cell: (row) => (
        <Badge variant={statusVariant(row.status)}>
          {STATUS_TAGIHAN_LABEL[row.status] || row.status}
        </Badge>
      ),
    },
    {
      accessorKey: 'id' as keyof TagihanWithRelations,
      header: 'Aksi',
      cell: (row) => (
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => router.push(`/dashboard/tagihan/${row.id}`)}
          >
            <Eye className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="text-red-500 hover:text-red-700"
            onClick={() => {
              if (confirm('Hapus tagihan ini?')) {
                deleteTagihan.mutate(row.id);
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
          <h2 className="text-lg font-semibold text-gray-900">Daftar Tagihan</h2>
          <p className="text-sm text-gray-500">
            Kelola semua tagihan siswa
          </p>
        </div>
        <Link href="/dashboard/tagihan/baru">
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Tagihan Baru
          </Button>
        </Link>
      </div>

      <DataTable
        columns={columns}
        data={tagihanList || []}
        isLoading={isLoading}
        emptyMessage="Belum ada tagihan. Buat tagihan baru untuk mulai."
      />
    </div>
  );
}
