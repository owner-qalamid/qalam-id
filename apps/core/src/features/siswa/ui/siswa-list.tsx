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
} from 'lucide-react';
import { useSiswaList, useDeleteSiswa } from '../logic/use-siswa';
import { useTenant } from '@/lib/tenant-context';
import type { Siswa } from '@qalam/database';

const statusColors: Record<string, 'default' | 'secondary' | 'destructive' | 'outline'> = {
  aktif: 'default',
  alumni: 'secondary',
  keluar: 'destructive',
  lulus: 'outline',
};

export default function SiswaList() {
  const { units } = useTenant();
  const unitId = units[0]?.id || '';
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const pageSize = 10;

  const { data, isLoading } = useSiswaList(unitId, {
    page,
    pageSize,
    filters: {
      search: search || undefined,
      status: statusFilter || undefined,
    },
  });

  const deleteSiswa = useDeleteSiswa();
  const totalPages = data ? Math.ceil(data.total / pageSize) : 0;

  const columns: DataTableColumn<Siswa>[] = [
    {
      accessorKey: 'nama',
      header: 'Nama',
      cell: (row: Siswa) => (
        <Link
          href={`/dashboard/siswa/${row.id}`}
          className="font-medium text-teal-600 hover:underline"
        >
          {row.nama}
        </Link>
      ),
    },
    {
      accessorKey: 'nis',
      header: 'NIS',
    },
    {
      accessorKey: 'jenisKelamin',
      header: 'Jenis Kelamin',
      cell: (row: Siswa) =>
        row.jenisKelamin === 'L' ? 'Laki-laki' : row.jenisKelamin === 'P' ? 'Perempuan' : '-',
    },
    {
      accessorKey: 'status',
      header: 'Status',
      cell: (row: Siswa) => (
        <Badge variant={statusColors[row.status] || 'outline'}>
          {row.status}
        </Badge>
      ),
    },
    {
      accessorKey: 'id',
      header: 'Aksi',
      cell: (row: Siswa) => (
        <div className="flex items-center gap-2">
          <Link href={`/dashboard/siswa/${row.id}/edit`}>
            <Button variant="ghost" size="sm">
              <Edit className="h-4 w-4" />
            </Button>
          </Link>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              if (confirm('Hapus siswa ini?')) {
                deleteSiswa.mutate(row.id);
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
        <h1 className="text-2xl font-bold text-gray-900">Data Siswa</h1>
        <Link href="/dashboard/siswa/baru">
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Tambah Siswa
          </Button>
        </Link>
      </div>

      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <Input
            placeholder="Cari nama siswa..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            className="pl-10"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value);
            setPage(1);
          }}
          className="rounded-md border border-gray-300 px-3 py-2 text-sm"
        >
          <option value="">Semua Status</option>
          <option value="aktif">Aktif</option>
          <option value="alumni">Alumni</option>
          <option value="keluar">Keluar</option>
          <option value="lulus">Lulus</option>
        </select>
      </div>

      <DataTable
        columns={columns}
        data={data?.data || []}
        isLoading={isLoading}
        emptyMessage="Belum ada data siswa."
      />

      {totalPages > 1 && (
        <div className="flex items-center justify-between pt-2">
          <p className="text-sm text-gray-500">
            Total {data?.total || 0} siswa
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
