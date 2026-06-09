'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  DataTable,
  DataTableColumn,
  Badge,
  Button,
  Input,
} from '@qalam/ui';
import {
  Plus,
  Search,
  Edit,
  Trash2,
  ChevronLeft,
  ChevronRight,
  User,
} from 'lucide-react';
import { useOrtuList } from '../logic/use-ortu';
import { useTenant } from '@/lib/tenant-context';
import type { OrtuWithRelations } from '../data/ortu.types';

export default function OrtuList() {
  const { units } = useTenant();
  const unitId = units[0]?.id || '';
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const pageSize = 10;

  const { data, isLoading } = useOrtuList(unitId, {
    page,
    pageSize,
    search: search || undefined,
  });

  const totalPages = data ? Math.ceil(data.total / pageSize) : 0;

  const columns: DataTableColumn<OrtuWithRelations>[] = [
    {
      accessorKey: 'nama',
      header: 'Nama',
      cell: (row: OrtuWithRelations) => (
        <Link
          href={`/dashboard/ortu/${row.id}`}
          className="font-medium text-teal-600 hover:underline"
        >
          {row.nama}
        </Link>
      ),
    },
    {
      accessorKey: 'email',
      header: 'Email',
    },
    {
      accessorKey: 'phone',
      header: 'Telepon',
      cell: (row: OrtuWithRelations) => row.phone || '-',
    },
    {
      accessorKey: 'jumlahAnak',
      header: 'Jumlah Anak',
      cell: (row: OrtuWithRelations) => (
        <Badge variant="secondary">{row.jumlahAnak} anak</Badge>
      ),
    },
    {
      accessorKey: 'id',
      header: 'Aksi',
      cell: (row: OrtuWithRelations) => (
        <div className="flex items-center gap-1">
          <Link href={`/dashboard/ortu/${row.id}/edit`}>
            <Button variant="ghost" size="sm">
              <Edit className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Data Orang Tua / Wali</h1>
        <Link href="/dashboard/ortu/baru">
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Tambah Orang Tua
          </Button>
        </Link>
      </div>

      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <Input
            placeholder="Cari nama atau email..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            className="pl-10"
          />
        </div>
      </div>

      <DataTable
        columns={columns}
        data={data?.data || []}
        isLoading={isLoading}
        emptyMessage="Belum ada data orang tua."
      />

      {totalPages > 1 && (
        <div className="flex items-center justify-between pt-2">
          <p className="text-sm text-gray-500">
            Total {data?.total || 0} orang tua
          </p>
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
