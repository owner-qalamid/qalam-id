'use client';

import { Card, CardHeader, CardTitle, CardContent } from '@qalam/ui';
import { formatCurrency, formatDate } from '@qalam/utils';
import type { DonasiStats } from '../data/donasi.types';
import { HandCoins, Receipt, Clock } from 'lucide-react';

interface DonasiStatsCardProps {
  stats: DonasiStats | undefined;
  isLoading: boolean;
}

export default function DonasiStatsCard({ stats, isLoading }: DonasiStatsCardProps) {
  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Statistik Donasi</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex-1 animate-pulse h-16 bg-gray-100 rounded-lg" />
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Statistik Donasi</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-3 gap-3">
          {/* Total Jumlah */}
          <div className="bg-emerald-50 rounded-lg p-3 text-center">
            <HandCoins className="h-5 w-5 mx-auto text-emerald-600 mb-1" />
            <p className="text-lg font-bold text-emerald-700">
              {formatCurrency(stats?.totalJumlah ?? 0)}
            </p>
            <p className="text-xs text-emerald-600">Total Donasi</p>
          </div>

          {/* Jumlah Donasi */}
          <div className="bg-blue-50 rounded-lg p-3 text-center">
            <Receipt className="h-5 w-5 mx-auto text-blue-600 mb-1" />
            <p className="text-lg font-bold text-blue-700">
              {stats?.totalDonasi ?? 0}x
            </p>
            <p className="text-xs text-blue-600">Donasi</p>
          </div>

          {/* Donasi Terakhir */}
          <div className="bg-purple-50 rounded-lg p-3 text-center">
            <Clock className="h-5 w-5 mx-auto text-purple-600 mb-1" />
            <p className="text-xs font-semibold text-purple-700 truncate">
              {stats?.donasiTerakhir
                ? formatDate(stats.donasiTerakhir.tanggal)
                : '-'}
            </p>
            <p className="text-xs text-purple-600">Terakhir</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
