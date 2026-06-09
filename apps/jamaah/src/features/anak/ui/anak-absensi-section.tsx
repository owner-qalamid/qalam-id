'use client';

import { useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, Badge } from '@qalam/ui';
import { useAnakAbsensi } from '../logic/use-anak';
import { formatDate } from '@qalam/utils';
import type { AnakAbsensiItem } from '../data/anak.types';

const STATUS_LABEL: Record<string, { label: string; variant: 'success' | 'warning' | 'secondary' | 'destructive' }> = {
  hadir: { label: 'Hadir', variant: 'success' },
  sakit: { label: 'Sakit', variant: 'warning' },
  izin: { label: 'Izin', variant: 'secondary' },
  alpha: { label: 'Alpha', variant: 'destructive' },
};

interface AnakAbsensiSectionProps {
  siswaId: string;
  semester?: string;
}

export default function AnakAbsensiSection({ siswaId, semester }: AnakAbsensiSectionProps) {
  const { data: absensiList, isLoading } = useAnakAbsensi(siswaId, semester);

  const rekap = useMemo(() => {
    if (!absensiList) return null;
    const counts = { hadir: 0, sakit: 0, izin: 0, alpha: 0 };
    absensiList.forEach((a) => {
      if (a.status in counts) counts[a.status as keyof typeof counts]++;
    });
    const total = absensiList.length;
    return {
      ...counts,
      total,
      persentase: total > 0 ? Math.round((counts.hadir / total) * 100) : 0,
    };
  }, [absensiList]);

  if (isLoading) {
    return (
      <Card>
        <CardContent className="p-4 space-y-3 animate-pulse">
          <div className="flex gap-2">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-14 bg-gray-200 rounded flex-1" />
            ))}
          </div>
          <div className="h-32 bg-gray-100 rounded" />
        </CardContent>
      </Card>
    );
  }

  if (!absensiList || absensiList.length === 0) {
    return (
      <Card>
        <CardContent className="p-8 text-center text-gray-500">
          <p>Belum ada data absensi untuk semester ini.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-base">Rekap Absensi</CardTitle>
      </CardHeader>
      <CardContent className="p-4 pt-0">
        {/* Summary badges */}
        <div className="grid grid-cols-4 gap-2 mb-4">
          {(['hadir', 'sakit', 'izin', 'alpha'] as const).map((status) => {
            const meta = STATUS_LABEL[status];
            const count = rekap?.[status] ?? 0;
            return (
              <div key={status} className="text-center p-2 rounded-lg bg-gray-50">
                <Badge variant={meta.variant} className="mb-1">
                  {meta.label}
                </Badge>
                <p className="text-lg font-bold text-gray-800">{count}</p>
              </div>
            );
          })}
        </div>

        {/* Kehadiran percentage */}
        {rekap && (
          <div className="text-center mb-4 p-3 bg-blue-50 rounded-lg">
            <p className="text-sm text-blue-700">
              Persentase Kehadiran:{' '}
              <span className="font-bold text-lg">{rekap.persentase}%</span>
            </p>
          </div>
        )}

        {/* Detail list */}
        <div className="divide-y">
          {absensiList.map((a) => {
            const meta = STATUS_LABEL[a.status] || { label: a.status, variant: 'outline' as const };
            return (
              <div key={a.id} className="flex items-center justify-between py-3">
                <div>
                  <p className="text-sm text-gray-900">{formatDate(a.tanggal)}</p>
                  {a.keterangan && (
                    <p className="text-xs text-gray-500 mt-0.5">{a.keterangan}</p>
                  )}
                </div>
                <Badge variant={meta.variant}>{meta.label}</Badge>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
