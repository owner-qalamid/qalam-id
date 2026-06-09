'use client';

import { Card, CardHeader, CardTitle, CardContent, Badge, cn } from '@qalam/ui';
import type { SiswaAbsensi } from '../data/dashboard.types';

interface SiswaAbsensiTableProps {
  data: SiswaAbsensi[] | null | undefined;
  loading?: boolean;
}

const STATUS_LABEL: Record<string, { label: string; color: string }> = {
  hadir: { label: 'Hadir', color: 'bg-green-100 text-green-700' },
  sakit: { label: 'Sakit', color: 'bg-yellow-100 text-yellow-700' },
  izin: { label: 'Izin', color: 'bg-blue-100 text-blue-700' },
  alpha: { label: 'Alpha', color: 'bg-red-100 text-red-700' },
  dispensasi: { label: 'Dispensasi', color: 'bg-purple-100 text-purple-700' },
};

export default function SiswaAbsensiTable({
  data,
  loading,
}: SiswaAbsensiTableProps) {
  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Absensi</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="animate-pulse space-y-3">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-8 rounded bg-gray-100" />
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!data || data.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Absensi</CardTitle>
        </CardHeader>
        <CardContent className="text-center text-sm text-gray-500">
          Belum ada data absensi
        </CardContent>
      </Card>
    );
  }

  // Rekap
  const rekap: Record<string, number> = {};
  data.forEach((a) => {
    rekap[a.status] = (rekap[a.status] || 0) + 1;
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle>Absensi</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Rekap badges */}
        <div className="flex flex-wrap gap-2">
          {Object.entries(rekap).map(([status, count]) => {
            const info = STATUS_LABEL[status] || {
              label: status,
              color: 'bg-gray-100 text-gray-600',
            };
            return (
              <Badge key={status} className={cn('text-xs', info.color)}>
                {info.label}: {count}
              </Badge>
            );
          })}
        </div>

        {/* Table */}
        <div className="max-h-72 overflow-y-auto">
          <table className="w-full text-left text-sm">
            <thead className="sticky top-0 bg-white">
              <tr className="border-b border-gray-100">
                <th className="px-3 py-2 font-medium text-gray-500">Tanggal</th>
                <th className="px-3 py-2 font-medium text-gray-500">Status</th>
                <th className="px-3 py-2 font-medium text-gray-500">
                  Keterangan
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {data.map((a) => (
                <tr key={a.id} className="transition-colors hover:bg-gray-50">
                  <td className="px-3 py-2 text-gray-900">{a.tanggal}</td>
                  <td className="px-3 py-2">
                    <Badge
                      className={cn(
                        'text-xs',
                        STATUS_LABEL[a.status]?.color ||
                          'bg-gray-100 text-gray-600',
                      )}
                    >
                      {STATUS_LABEL[a.status]?.label || a.status}
                    </Badge>
                  </td>
                  <td className="max-w-[200px] truncate px-3 py-2 text-gray-500">
                    {a.keterangan || '-'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
