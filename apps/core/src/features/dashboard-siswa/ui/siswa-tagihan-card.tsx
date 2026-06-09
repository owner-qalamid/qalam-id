'use client';

import { Card, CardHeader, CardTitle, CardContent, Badge, cn } from '@qalam/ui';
import { formatCurrency } from '@qalam/utils';
import type { SiswaTagihan } from '../data/dashboard.types';

interface SiswaTagihanCardProps {
  data: SiswaTagihan[] | null | undefined;
  loading?: boolean;
}

export default function SiswaTagihanCard({
  data,
  loading,
}: SiswaTagihanCardProps) {
  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Tagihan</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="animate-pulse space-y-3">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-12 rounded bg-gray-100" />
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
          <CardTitle>Tagihan</CardTitle>
        </CardHeader>
        <CardContent className="text-center text-sm text-gray-500">
          Tidak ada tagihan
        </CardContent>
      </Card>
    );
  }

  const totalTagihan = data.reduce((sum, t) => sum + t.jumlah, 0);
  const totalTerbayar = data.reduce((sum, t) => {
    const terbayar = t.pembayaran?.reduce((s, p) => s + p.jumlah, 0) || 0;
    return sum + terbayar;
  }, 0);
  const totalSisa = totalTagihan - totalTerbayar;
  const lunasCount = data.filter((t) => t.status === 'lunas').length;
  const belumCount = data.filter((t) => t.status !== 'lunas').length;

  const BULAN_INDONESIA = [
    'Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun',
    'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des',
  ];

  const STATUS_WARNA: Record<string, string> = {
    lunas: 'bg-green-100 text-green-700',
    belum_lunas: 'bg-red-100 text-red-700',
    sebagian: 'bg-yellow-100 text-yellow-700',
  };

  const STATUS_LABEL: Record<string, string> = {
    lunas: 'Lunas',
    belum_lunas: 'Belum Lunas',
    sebagian: 'Sebagian',
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Tagihan SPP</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Ringkasan */}
        <div className="grid grid-cols-3 gap-2 text-center text-xs">
          <div className="rounded-lg bg-gray-50 p-2">
            <p className="text-gray-500">Total</p>
            <p className="font-bold text-gray-900">
              {formatCurrency(totalTagihan)}
            </p>
          </div>
          <div className="rounded-lg bg-green-50 p-2">
            <p className="text-green-600">Terbayar</p>
            <p className="font-bold text-green-700">
              {formatCurrency(totalTerbayar)}
            </p>
          </div>
          <div className="rounded-lg bg-red-50 p-2">
            <p className="text-red-600">Sisa</p>
            <p className="font-bold text-red-700">
              {formatCurrency(totalSisa)}
            </p>
          </div>
        </div>

        {/* Info Lunas/Belum */}
        <div className="flex items-center gap-3 text-xs text-gray-500">
          <span>Lunas: {lunasCount}</span>
          <span>Belum: {belumCount}</span>
        </div>

        {/* Daftar Tagihan */}
        <div className="max-h-64 space-y-2 overflow-y-auto">
          {data.map((t) => {
            const terbayar =
              t.pembayaran?.reduce((s, p) => s + p.jumlah, 0) || 0;
            return (
              <div
                key={t.id}
                className="flex items-center justify-between rounded-lg border border-gray-100 p-3 text-sm transition-colors hover:bg-gray-50"
              >
                <div>
                  <p className="font-medium text-gray-900">
                    {BULAN_INDONESIA[t.bulan - 1]} {t.tahun}
                  </p>
                  <p className="text-xs text-gray-400">
                    {formatCurrency(t.jumlah)}
                    {terbayar > 0 && terbayar < t.jumlah && (
                      <span className="text-yellow-600">
                        {' '}
                        (dibayar {formatCurrency(terbayar)})
                      </span>
                    )}
                  </p>
                </div>
                <Badge
                  className={cn(
                    'text-xs',
                    STATUS_WARNA[t.status] || 'bg-gray-100 text-gray-600',
                  )}
                >
                  {STATUS_LABEL[t.status] || t.status}
                </Badge>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
