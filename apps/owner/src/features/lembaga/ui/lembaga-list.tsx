'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button, Input, DataTable, type DataTableColumn } from '@qalam/ui';
import { Plus, Search, Edit, Trash2, ChevronUp, ChevronDown } from 'lucide-react';
import Link from 'next/link';
import { useLembagaList, useDeleteLembaga } from '../logic/use-lembaga';
import { LembagaTierBadge } from './lembaga-tier-badge';
import type { LembagaWithStats } from '../data/lembaga.types';
import { formatDate } from '@qalam/utils';

interface LembagaListProps {
  onSearchChange?: (search: string) => void;
}

export function LembagaList({ onSearchChange }: LembagaListProps) {
  const router = useRouter();
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [tier, setTier] = useState<string>('');
  const limit = 10;

  const { data, isLoading, isError, error } = useLembagaList({ search, page, limit, tier: tier as any });
  const deleteMutation = useDeleteLembaga();

  const handleSearch = (value: string) => {
    setSearch(value);
    setPage(1);
    onSearchChange?.(value);
  };

  const handleDelete = (id: string, nama: string) => {
    if (window.confirm(`Hapus lembaga "${nama}"? Tindakan ini tidak dapat dibatalkan.`)) {
      deleteMutation.mutate(id);
    }
  };

  const columns: DataTableColumn<LembagaWithStats>[] = [
    {
      accessorKey: 'nama',
      header: 'Nama Lembaga',
      sortable: true,
      cell: (row) => (
        <Link href={`/lembaga/${row.id}`} className="font-medium hover:underline">
          {row.nama}
        </Link>
      ),
    },
    {
      accessorKey: 'subdomain',
      header: 'Subdomain',
      cell: (row) => (
        <span className="text-muted-foreground text-sm">
          {row.subdomain}.qalam.id
        </span>
      ),
    },
    {
      accessorKey: 'tier',
      header: 'Tier',
      cell: (row) => <LembagaTierBadge tier={row.tier as any} />,
    },
    {
      accessorKey: 'totalUnit',
      header: 'Unit',
      className: 'text-center',
    },
    {
      accessorKey: 'totalUser',
      header: 'Pengguna',
      className: 'text-center',
    },
    {
      accessorKey: 'createdAt',
      header: 'Dibuat',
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
          <Link href={`/lembaga/${row.id}/edit`}>
            <Button variant="ghost" size="icon" title="Edit">
              <Edit className="h-4 w-4" />
            </Button>
          </Link>
          <Button
            variant="ghost"
            size="icon"
            title="Hapus"
            onClick={() => handleDelete(row.id, row.nama)}
            disabled={deleteMutation.isPending}
          >
            <Trash2 className="h-4 w-4 text-red-500" />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 flex-1 min-w-[280px]">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Cari nama atau subdomain..."
              value={search}
              onChange={(e) => handleSearch(e.target.value)}
              className="pl-9"
            />
          </div>
          <select
            value={tier}
            onChange={(e) => { setTier(e.target.value); setPage(1); }}
            className="h-10 rounded-md border border-input bg-background px-3 text-sm"
          >
            <option value="">Semua Tier</option>
            <option value="starter">Starter</option>
            <option value="premium">Premium</option>
          </select>
        </div>
        <Link href="/lembaga/baru">
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Tambah Lembaga
          </Button>
        </Link>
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
        emptyMessage="Belum ada lembaga terdaftar."
      />

      {/* Pagination */}
      {data && data.totalPages > 1 && (
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">
            Menampilkan {(page - 1) * limit + 1}–{Math.min(page * limit, data.total)} dari {data.total}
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
              disabled={page >= data.totalPages}
              onClick={() => setPage(page + 1)}
            >
              Selanjutnya
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
