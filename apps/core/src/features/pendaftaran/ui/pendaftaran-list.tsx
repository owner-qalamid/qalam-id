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
  Search,
  ChevronLeft,
  ChevronRight,
  Eye,
  CheckCircle,
  XCircle,
} from 'lucide-react';
import { usePendaftaranList, useUpdatePendaftaranStatus } from '../logic/use-pendaftaran';
import { useTenant } from '@/lib/tenant-context';
import type { PendaftaranWithUnit } from '../data/pendaftaran.types';

const statusColors: Record<string, 'default' | 'secondary' | 'destructive' | 'outline'> = {
  pending: 'secondary',
  diterima: 'default',
  ditolak: 'destructive',
};

const statusLabels: Record<string, string> = {
  pending: 'Pending',
  diterima: 'Diterima',
  ditolak: 'Ditolak',
};

export default function PendaftaranList() {
  const { lembagaId } = useTenant();
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const pageSize = 10;

  const { data, isLoading } = usePendaftaranList(lembagaId || '', {
    page,
    pageSize,
    filters: {
      search: search || undefined,
      status: statusFilter || undefined,
    },
  });

  const updateStatus = useUpdatePendaftaranStatus();
  const totalPages = data ? Math.ceil(data.total / pageSize) : 0;

  const handleTerima = (id: string) => {
    if (confirm('Terima pendaftaran ini?')) {
      updateStatus.mutate({ id, status: 'diterima' });
    }
  };

  const handleTolak = (id: string) => {
    const catatan = prompt('Alasan penolakan (opsional):');
    updateStatus.mutate({ id, status: 'ditolak', catatan: catatan || undefined });
  };

  const columns: DataTableColumn<PendaftaranWithUnit>[] = [
    {
      accessorKey: 'calonSiswaData',
      header: 'Nama Calon',
      cell: (row: PendaftaranWithUnit) => {
        const data = row.calonSiswaData as { nama?: string } | null;
        return (
          <Link
            href={`/dashboard/pendaftaran/${row.id}`}
            className="font-medium text-teal-600 hover:underline"
          >
            {data?.nama || '-'}
          </Link>
        );
      },
    },
    {
      accessorKey: 'unitNama',
      header: 'Unit',
      cell: (row: PendaftaranWithUnit) => row.unitNama || '-',
    },
    {
      accessorKey: 'status',
      header: 'Status',
      cell: (row: PendaftaranWithUnit) => (
        <Badge variant={statusColors[row.status] || 'outline'}>
          {statusLabels[row.status] || row.status}
        </Badge>
      ),
    },
    {
      accessorKey: 'createdAt',
      header: 'Tanggal Daftar',
      cell: (row: PendaftaranWithUnit) =>
        row.createdAt ? new Date(row.createdAt).toLocaleDateString('id-ID') : '-',
    },
    {
      accessorKey: 'id',
      header: 'Aksi',
      cell: (row: PendaftaranWithUnit) => (
        <div className="flex items-center gap-1">
          <Link href={`/dashboard/pendaftaran/${row.id}`}>
            <Button variant="ghost" size="sm">
              <Eye className="h-4 w-4" />
            </Button>
          </Link>
          {row.status === 'pending' && (
            <>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleTerima(row.id)}
              >
                <CheckCircle className="h-4 w-4 text-green-600" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleTolak(row.id)}
              >
                <XCircle className="h-4 w-4 text-red-600" />
              </Button>
            </>
          )}
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Pendaftaran (PSB)</h1>
      </div>

      <div className="flex flex-wrap gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <Input
            placeholder="Cari nama calon..."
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
          <option value="pending">Pending</option>
          <option value="diterima">Diterima</option>
          <option value="ditolak">Ditolak</option>
        </select>
      </div>

      <DataTable
        columns={columns}
        data={data?.data || []}
        isLoading={isLoading}
        emptyMessage="Belum ada pendaftaran masuk."
      />

      {totalPages > 1 && (
        <div className="flex items-center justify-between pt-2">
          <p className="text-sm text-gray-500">
            Total {data?.total || 0} pendaftaran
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
