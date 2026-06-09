'use client';

import { Card, CardContent } from '@qalam/ui';
import { Wallet, CreditCard, TrendingDown } from 'lucide-react';
import { formatCurrency } from '@qalam/utils';
import type { TagihanStats } from '../data/tagihan.types';

interface TagihanStatsCardProps {
  stats?: TagihanStats;
  loading?: boolean;
}

export default function TagihanStatsCard({ stats, loading }: TagihanStatsCardProps) {
  if (loading) {
    return (
      <div className="grid grid-cols-3 gap-3 p-4 pb-0">
        {[1, 2, 3].map((i) => (
          <Card key={i} className="animate-pulse">
            <CardContent className="p-4 text-center">
              <div className="w-8 h-8 bg-gray-200 rounded-full mx-auto mb-2" />
              <div className="h-6 bg-gray-200 rounded w-3/4 mx-auto" />
              <div className="h-3 bg-gray-200 rounded w-1/2 mx-auto mt-1" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (!stats) return null;

  const items = [
    {
      icon: CreditCard,
      label: 'Total Tagihan',
      value: formatCurrency(stats.totalTagihan),
      color: 'text-blue-600',
      bg: 'bg-blue-50',
    },
    {
      icon: Wallet,
      label: 'Telah Dibayar',
      value: formatCurrency(stats.totalTerbayar),
      color: 'text-emerald-600',
      bg: 'bg-emerald-50',
    },
    {
      icon: TrendingDown,
      label: 'Sisa Tagihan',
      value: formatCurrency(stats.sisa),
      color: stats.sisa > 0 ? 'text-red-600' : 'text-emerald-600',
      bg: stats.sisa > 0 ? 'bg-red-50' : 'bg-emerald-50',
    },
  ];

  return (
    <div className="grid grid-cols-3 gap-3 p-4 pb-0">
      {items.map((item) => (
        <Card key={item.label}>
          <CardContent className="p-4 text-center">
            <div className={`w-8 h-8 rounded-full ${item.bg} flex items-center justify-center mx-auto mb-2`}>
              <item.icon className={`w-4 h-4 ${item.color}`} />
            </div>
            <p className="text-sm font-bold text-gray-900 truncate">{item.value}</p>
            <p className="text-xs text-gray-500 mt-0.5">{item.label}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
