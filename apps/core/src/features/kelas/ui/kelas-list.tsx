'use client';

import { useState } from 'react';
import Link from 'next/link';
import { DataTable, DataTableColumn, Button, Input } from '@qalam/ui';
import { Plus, Search, Edit, Trash2, ChevronLeft, ChevronRight } from 'lucide-react';
import { useKelasList, useDeleteKelas } from '../logic/use-kelas';
import { useTenant } from '@/lib/tenant-context';
import type { Kelas } from '@qalam/database';

export default function KelasList() {
  const { units } = useTenant();
  const unitId = units[0]?.id || '';
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const pageSize = 10;

  const { data, isLoading } = useKelasList(unitId, {
    page,
    pageSize,
    filters: { search: search || undefined },
  });

  const deleteKelas = useDeleteKelas();
  const totalPages = data ? Math.ceil(data.total / pageSize) : 0;

  const columns: DataTableColumn<Kelas>[] = [
    {
      accessorKey: 'nama',
      header: 'Nama',
      cell: (row: Kelas) => (
        <Link
          href={`/dashboard/kelas/${row.id}`}
          className="font-medium text-teal-600 hover:underline"
        >
          {row.nama}
        </Link>
      ),
    },
    {
      accessorKey: 'tahunAjar',
      header: 'Tahun Ajar',
    },
    {
      accessorKey: 'waliKelasGuruId',
      header: 'Wali Kelas',
      cell: () => <span className="text-gray-400">-</span>,
    },
    {
      accessorKey: 'id',
      header: 'Aksi',
      cell: (row: Kelas) => (
        <div className="flex items-center gap-2">
          <Link href={`/dashboard/kelas/${row.id}/edit`}>
            <Button variant="ghost" size="sm">
              <Edit className="h-4 w-4" />
            </Button>
          </Link>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              if (confirm('Hapus kelas ini?')) {
                deleteKelas.mutate(row.id);
              }
            }}
          >
            <Trash2 className="h-4 w-4 text-red-500" />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Data Kelas</h1>
        <Link href="/dashboard/kelas/baru">
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Tambah Kelas
          </Button>
        </Link>
      </div>

      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
        <Input
          placeholder="Cari nama kelas..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          className="pl-10"
        />
      </div>

      <DataTable
        columns={columns}
        data={data?.data || []}
        isLoading={isLoading}
        emptyMessage="Belum ada data kelas."
      />

      {totalPages > 1 && (
        <div className="flex items-center justify-between pt-2">
          <p className="text-sm text-gray-500">Total {data?.total || 0} kelas</p>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={page <= 1}
              onClick={() => setPage(page - 1)}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <span className="text-sm text-gray-600">
              {page} / {totalPages}
            </span>
            <Button
              variant="outline"
              size="sm"
              disabled={page >= totalPages}
              onClick={() => setPage(page + 1)}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
