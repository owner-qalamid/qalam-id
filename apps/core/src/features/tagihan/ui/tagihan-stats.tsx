'use client';

import { Card, CardContent } from '@qalam/ui';
import { formatCurrency } from '@qalam/utils';
import { useTagihanStats } from '../logic/use-tagihan';
import { DollarSign, CheckCircle, AlertTriangle, TrendingUp } from 'lucide-react';

export function TagihanStats() {
  const { data: stats, isLoading } = useTagihanStats();

  const statCards = [
    {
      icon: DollarSign,
      label: 'Total Tagihan',
      value: stats?.totalJumlah || 0,
      color: 'bg-blue-50 text-blue-600',
      format: true,
    },
    {
      icon: CheckCircle,
      label: 'Sudah Lunas',
      value: stats?.totalLunas || 0,
      color: 'bg-green-50 text-green-600',
      format: true,
    },
    {
      icon: AlertTriangle,
      label: 'Piutang',
      value: stats?.totalPiutang || 0,
      color: 'bg-red-50 text-red-600',
      format: true,
    },
    {
      icon: TrendingUp,
      label: 'Persentase Lunas',
      value: stats?.persentaseLunas || 0,
      color: 'bg-purple-50 text-purple-600',
      format: false,
    },
  ];

  const getValue = (card: (typeof statCards)[number]) => {
    if (isLoading) {
      return (
        <span className="inline-block h-6 w-16 animate-pulse rounded bg-gray-200" />
      );
    }
    if (card.format) {
      return formatCurrency(card.value as number);
    }
    return `${card.value}%`;
  };

  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {statCards.map((stat) => (
        <Card key={stat.label}>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-lg ${stat.color}`}
              >
                <stat.icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs text-gray-500">{stat.label}</p>
                <p className="text-lg font-bold text-gray-900">
                  {getValue(stat)}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
