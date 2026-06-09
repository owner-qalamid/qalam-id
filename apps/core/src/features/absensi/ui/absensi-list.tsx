'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  DataTable,
  DataTableColumn,
  Badge,
  Button,
} from '@qalam/ui';
import {
  Plus,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
} from 'lucide-react';
import { useAbsensiList } from '../logic/use-absensi';
import { useTenant } from '@/lib/tenant-context';
import type { Absensi } from '@qalam/database';

const statusColors: Record<string, 'default' | 'secondary' | 'destructive' | 'outline'> = {
  hadir: 'default',
  sakit: 'destructive',
  izin: 'secondary',
  alpha: 'outline',
};

const statusLabels: Record<string, string> = {
  hadir: 'Hadir',
  sakit: 'Sakit',
  izin: 'Izin',
  alpha: 'Alpha',
};

interface AbsensiListProps {
  kelasId?: string;
}

export default function AbsensiList({ kelasId: propKelasId }: AbsensiListProps) {
  const { units } = useTenant();
  const [selectedKelasId, setSelectedKelasId] = useState(propKelasId || '');
  const [filterStatus, setFilterStatus] = useState('');
  const [page, setPage] = useState(1);

  const kelasId = propKelasId || selectedKelasId;
  const { data, isLoading } = useAbsensiList(kelasId, {
    filters: filterStatus ? { status: filterStatus } : undefined,
  });

  const columns: DataTableColumn<Absensi>[] = [
    {
      accessorKey: 'tanggal',
      header: 'Tanggal',
      cell: (row: Absensi) => row.tanggal || '-',
    },
    {
      accessorKey: 'status',
      header: 'Status',
      cell: (row: Absensi) => (
        <Badge variant={statusColors[row.status] || 'outline'}>
          {statusLabels[row.status] || row.status}
        </Badge>
      ),
    },
    {
      accessorKey: 'keterangan',
      header: 'Keterangan',
      cell: (row: Absensi) => row.keterangan || '-',
    },
  ];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Absensi</h1>
        <div className="flex gap-2">
          <Link href="/dashboard/absensi/baru">
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Absensi Baru
            </Button>
          </Link>
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <div className="flex items-center gap-2">
          <label className="text-sm font-medium text-gray-700">Kelas:</label>
          <select
            value={selectedKelasId}
            onChange={(e) => {
              setSelectedKelasId(e.target.value);
              setPage(1);
            }}
            className="rounded-md border border-gray-300 px-3 py-2 text-sm"
          >
            <option value="">Pilih Kelas</option>
            {units.map((unit) => (
              <optgroup key={unit.id} label={unit.nama}>
                {/* Kelas options would come from useKelasList - simplified here */}
              </optgroup>
            ))}
          </select>
        </div>
        <select
          value={filterStatus}
          onChange={(e) => {
            setFilterStatus(e.target.value);
            setPage(1);
          }}
          className="rounded-md border border-gray-300 px-3 py-2 text-sm"
        >
          <option value="">Semua Status</option>
          <option value="hadir">Hadir</option>
          <option value="sakit">Sakit</option>
          <option value="izin">Izin</option>
          <option value="alpha">Alpha</option>
        </select>
      </div>

      <DataTable
        columns={columns}
        data={data || []}
        isLoading={isLoading}
        emptyMessage="Belum ada data absensi."
      />

      {page > 1 && (
        <div className="flex items-center justify-between pt-2">
          <p className="text-sm text-gray-500">
            Halaman {page}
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
            <span className="text-sm text-gray-600">{page}</span>
            <Button variant="outline" size="sm">
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
