'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button, Input, DataTable, type DataTableColumn } from '@qalam/ui';
import { Search, Eye, Shield } from 'lucide-react';
import { usePenggunaList } from '../logic/use-pengguna';
import type { PenggunaItem } from '../data/pengguna.types';
import { formatDate, formatPhone } from '@qalam/utils';
import { PenggunaRoleForm } from './pengguna-role-form';

export function PenggunaList() {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [roleFormOpen, setRoleFormOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<PenggunaItem | null>(null);
  const limit = 20;

  const { data, isLoading, isError, error } = usePenggunaList({ search, page, limit });

  const handleSearch = (value: string) => {
    setSearch(value);
    setPage(1);
  };

  const openRoleForm = (user: PenggunaItem) => {
    setSelectedUser(user);
    setRoleFormOpen(true);
  };

  const columns: DataTableColumn<PenggunaItem>[] = [
    {
      accessorKey: 'nama',
      header: 'Nama',
      cell: (row) => (
        <Link href={`/dashboard/pengguna/${row.id}`} className="font-medium hover:underline">
          {row.nama}
        </Link>
      ),
    },
    {
      accessorKey: 'email',
      header: 'Email',
      cell: (row) => (
        <span className="text-sm text-muted-foreground">{row.email}</span>
      ),
    },
    {
      accessorKey: 'phone',
      header: 'Telepon',
      cell: (row) => (
        <span className="text-sm text-muted-foreground">
          {row.phone ? formatPhone(row.phone) : '—'}
        </span>
      ),
    },
    {
      accessorKey: 'createdAt',
      header: 'Bergabung',
      cell: (row) => (
        <span className="text-sm text-muted-foreground">
          {formatDate(row.createdAt)}
        </span>
      ),
    },
    {
      accessorKey: 'id',
      header: 'Aksi',
      className: 'text-right',
      cell: (row) => (
        <div className="flex justify-end gap-1">
          <Link href={`/dashboard/pengguna/${row.id}`}>
            <Button variant="ghost" size="icon" title="Detail">
              <Eye className="h-4 w-4" />
            </Button>
          </Link>
          <Button
            variant="ghost"
            size="icon"
            title="Atur Role"
            onClick={() => openRoleForm(row)}
          >
            <Shield className="h-4 w-4 text-primary" />
          </Button>
        </div>
      ),
    },
  ];

  const totalPages = data ? Math.ceil(data.total / limit) : 1;

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Cari nama atau email..."
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
            className="pl-9"
          />
        </div>
      </div>

      {/* Error state */}
      {isError && (
        <div className="rounded-md border border-red-300 bg-red-50 p-4 text-sm text-red-700">
          Gagal memuat data: {(error as Error)?.message || 'Terjadi kesalahan'}
        </div>
      )}

      {/* Table */}
      <DataTable
        columns={columns}
        data={data?.data || []}
        isLoading={isLoading}
        emptyMessage="Belum ada pengguna terdaftar."
      />

      {/* Pagination */}
      {data && totalPages > 1 && (
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">
            Menampilkan {(page - 1) * limit + 1}–
            {Math.min(page * limit, data.total)} dari {data.total}
          </span>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={page <= 1}
              onClick={() => setPage(page - 1)}
            >
              Sebelumnya
            </Button>
            <Button
              variant="outline"
              size="sm"
              disabled={page >= totalPages}
              onClick={() => setPage(page + 1)}
            >
              Selanjutnya
            </Button>
          </div>
        </div>
      )}

      {/* Role form modal */}
      <PenggunaRoleForm
        open={roleFormOpen}
        onOpenChange={setRoleFormOpen}
        userId={selectedUser?.id}
        userName={selectedUser?.nama}
      />
    </div>
  );
}
