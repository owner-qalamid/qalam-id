'use client';

import { useState } from 'react';
import { Button, DataTable, type DataTableColumn, Badge } from '@qalam/ui';
import { Edit, Trash2 } from 'lucide-react';
import Link from 'next/link';
import { useUnits, useDeleteUnit } from '../logic/use-lembaga';
import { UNIT_TYPE_LABELS } from '@qalam/utils';
import type { Unit } from '../data/lembaga.types';

interface UnitListProps {
  lembagaId: string;
}

export function UnitList({ lembagaId }: UnitListProps) {
  const { data: units, isLoading, isError } = useUnits(lembagaId);
  const deleteMutation = useDeleteUnit(lembagaId);

  const handleDelete = (id: string, nama: string) => {
    if (window.confirm(`Hapus unit "${nama}"?`)) {
      deleteMutation.mutate(id);
    }
  };

  const columns: DataTableColumn<Unit>[] = [
    {
      accessorKey: 'nama',
      header: 'Nama Unit',
      cell: (row) => (
        <span className="font-medium">{row.nama}</span>
      ),
    },
    {
      accessorKey: 'type',
      header: 'Tipe',
      cell: (row) => (
        <Badge variant="secondary">
          {UNIT_TYPE_LABELS[row.type as keyof typeof UNIT_TYPE_LABELS] || row.type}
        </Badge>
      ),
    },
    {
      accessorKey: 'alamat',
      header: 'Alamat',
      cell: (row) => (
        <span className="text-sm text-muted-foreground">
          {row.alamat || '—'}
        </span>
      ),
    },
    {
      accessorKey: 'id',
      header: 'Aksi',
      className: 'text-right',
      cell: (row) => (
        <div className="flex justify-end gap-1">
          <Link href={`/lembaga/${lembagaId}/edit-unit/${row.id}`}>
            <Button variant="ghost" size="icon" title="Edit Unit">
              <Edit className="h-4 w-4" />
            </Button>
          </Link>
          <Button
            variant="ghost"
            size="icon"
            title="Hapus Unit"
            onClick={() => handleDelete(row.id, row.nama)}
            disabled={deleteMutation.isPending}
          >
            <Trash2 className="h-4 w-4 text-red-500" />
          </Button>
        </div>
      ),
    },
  ];

  if (isError) {
    return (
      <div className="rounded-md border border-red-300 bg-red-50 p-4 text-sm text-red-700">
        Gagal memuat data unit.
      </div>
    );
  }

  return (
    <DataTable
      columns={columns}
      data={units || []}
      isLoading={isLoading}
      emptyMessage="Belum ada unit untuk lembaga ini."
    />
  );
}
