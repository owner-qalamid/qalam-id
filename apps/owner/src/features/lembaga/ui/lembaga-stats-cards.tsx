'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@qalam/ui';
import { Building2, Sparkles, Layers, Plus } from 'lucide-react';
import { cn } from '@qalam/ui';
import type { LembagaStats } from '../data/lembaga.types';

interface StatsCardProps {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  className?: string;
}

function StatsCard({ icon, label, value, className }: StatsCardProps) {
  return (
    <Card className={cn('flex-1 min-w-[180px]', className)}>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {label}
        </CardTitle>
        <div className="h-8 w-8 rounded-md bg-primary/10 p-1.5 text-primary">
          {icon}
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-bold">{value}</div>
      </CardContent>
    </Card>
  );
}

interface LembagaStatsCardsProps {
  stats?: LembagaStats;
  isLoading?: boolean;
}

export function LembagaStatsCards({ stats, isLoading }: LembagaStatsCardsProps) {
  if (isLoading) {
    return (
      <div className="flex flex-wrap gap-4">
        {[1, 2, 3, 4].map((i) => (
          <Card key={i} className="flex-1 min-w-[180px] animate-pulse">
            <CardContent className="p-6">
              <div className="h-4 w-24 bg-gray-200 rounded mb-4" />
              <div className="h-8 w-16 bg-gray-200 rounded" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="flex flex-wrap gap-4">
      <StatsCard
        icon={<Building2 className="h-full w-full" />}
        label="Total Lembaga"
        value={stats?.total ?? 0}
      />
      <StatsCard
        icon={<Layers className="h-full w-full" />}
        label="Starter"
        value={stats?.starter ?? 0}
        className="border-gray-300"
      />
      <StatsCard
        icon={<Sparkles className="h-full w-full" />}
        label="Premium"
        value={stats?.premium ?? 0}
        className="border-yellow-300"
      />
      <StatsCard
        icon={<Plus className="h-full w-full" />}
        label="Baru Bulan Ini"
        value={stats?.newThisMonth ?? 0}
        className="border-green-300"
      />
    </div>
  );
}
