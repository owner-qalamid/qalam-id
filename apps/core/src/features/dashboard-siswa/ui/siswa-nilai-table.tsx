'use client';

import { Card, CardHeader, CardTitle, CardContent } from '@qalam/ui';
import type { SiswaNilai } from '../data/dashboard.types';

interface SiswaNilaiTableProps {
  data: SiswaNilai[] | null | undefined;
  loading?: boolean;
}

const STATUS_WARNA = {
  hijau: 'text-green-600 font-semibold',
  kuning: 'text-yellow-600 font-semibold',
  merah: 'text-red-600 font-semibold',
};

function nilaiWarna(nilai: number): string {
  if (nilai >= 85) return STATUS_WARNA.hijau;
  if (nilai >= 70) return STATUS_WARNA.kuning;
  return STATUS_WARNA.merah;
}

function nilaiLabel(nilai: number): string {
  if (nilai >= 90) return 'A (Sangat Baik)';
  if (nilai >= 80) return 'B (Baik)';
  if (nilai >= 70) return 'C (Cukup)';
  if (nilai >= 60) return 'D (Kurang)';
  return 'E (Sangat Kurang)';
}

export default function SiswaNilaiTable({
  data,
  loading,
}: SiswaNilaiTableProps) {
  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Nilai</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="animate-pulse space-y-3">
            {[...Array(5)].map((_, i) => (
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
          <CardTitle>Nilai</CardTitle>
        </CardHeader>
        <CardContent className="text-center text-sm text-gray-500">
          Belum ada data nilai
        </CardContent>
      </Card>
    );
  }

  const rataRata =
    data.reduce((sum, n) => sum + n.nilai, 0) / data.length;

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Nilai Akademik</CardTitle>
        <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-medium text-teal-700">
          Rata-rata: {rataRata.toFixed(1)}
        </span>
      </CardHeader>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="px-4 py-3 font-medium text-gray-500">No</th>
                <th className="px-4 py-3 font-medium text-gray-500">
                  Mata Pelajaran
                </th>
                <th className="px-4 py-3 font-medium text-gray-500">Nilai</th>
                <th className="hidden px-4 py-3 font-medium text-gray-500 sm:table-cell">
                  Keterangan
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {data.map((n, idx) => (
                <tr
                  key={n.id}
                  className="transition-colors hover:bg-gray-50"
                >
                  <td className="px-4 py-3 text-gray-400">{idx + 1}</td>
                  <td className="px-4 py-3 font-medium text-gray-900">
                    {n.mataPelajaran}
                  </td>
                  <td className={cn('px-4 py-3', nilaiWarna(n.nilai))}>
                    {n.nilai}
                  </td>
                  <td className="hidden px-4 py-3 text-xs text-gray-500 sm:table-cell">
                    {nilaiLabel(n.nilai)}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t-2 border-teal-100 bg-teal-50/50 font-medium">
                <td className="px-4 py-3 text-gray-500" colSpan={1}>
                  Total
                </td>
                <td className="px-4 py-3 text-gray-900">{data.length} Mapel</td>
                <td className={`px-4 py-3 ${nilaiWarna(rataRata)}`}>
                  {rataRata.toFixed(1)}
                </td>
                <td className="hidden px-4 py-3 text-xs text-gray-500 sm:table-cell">
                  Rata-rata
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}

// Re-export cn since this file doesn't import it directly
import { cn } from '@qalam/ui';
