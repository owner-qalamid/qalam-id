'use client';

import { useDonasiList, useDonasiStats } from '@/features/donasi/logic/use-donasi';
import { DonasiList } from '@/features/donasi/ui/donasi-list';
import { Card, CardContent } from '@qalam/ui';
import { formatCurrency } from '@qalam/utils';
import { Heart, DollarSign, Clock, CheckCircle, XCircle } from 'lucide-react';

function DonasiStatsCards() {
  const { data: stats, isLoading } = useDonasiStats();

  const cards = [
    {
      icon: DollarSign,
      label: 'Total Donasi',
      value: stats?.totalJumlah || 0,
      color: 'bg-teal-50 text-teal-600',
    },
    {
      icon: Heart,
      label: 'Jumlah Donasi Bulan Ini',
      value: stats?.jumlahBulanIni || 0,
      color: 'bg-pink-50 text-pink-600',
    },
    {
      icon: Clock,
      label: 'Pending',
      value: stats?.totalPending || 0,
      color: 'bg-amber-50 text-amber-600',
      plain: true,
    },
    {
      icon: CheckCircle,
      label: 'Diterima',
      value: stats?.totalDiterima || 0,
      color: 'bg-green-50 text-green-600',
      plain: true,
    },
    {
      icon: XCircle,
      label: 'Ditolak',
      value: stats?.totalDitolak || 0,
      color: 'bg-red-50 text-red-600',
      plain: true,
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
      {cards.map((card) => (
        <Card key={card.label}>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-lg ${card.color}`}
              >
                <card.icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs text-gray-500">{card.label}</p>
                <p className="text-lg font-bold text-gray-900">
                  {isLoading ? (
                    <span className="inline-block h-6 w-12 animate-pulse rounded bg-gray-200" />
                  ) : card.plain ? (
                    (card.value as number).toLocaleString('id-ID')
                  ) : (
                    formatCurrency(card.value as number)
                  )}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export default function DonasiPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Donasi</h1>
        <p className="mt-1 text-sm text-gray-500">
          Kelola donasi yang masuk ke lembaga
        </p>
      </div>

      <DonasiStatsCards />
      <DonasiList />
    </div>
  );
}
