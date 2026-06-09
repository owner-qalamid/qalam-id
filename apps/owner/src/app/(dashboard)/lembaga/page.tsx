'use client';

import { useLembagaStats } from '@/features/lembaga/logic/use-lembaga';
import { LembagaList } from '@/features/lembaga/ui/lembaga-list';
import { LembagaStatsCards } from '@/features/lembaga/ui/lembaga-stats-cards';

export default function LembagaPage() {
  const { data: stats, isLoading: statsLoading } = useLembagaStats();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Lembaga</h1>
        <p className="text-muted-foreground mt-1">
          Kelola seluruh lembaga di platform Qalam.id
        </p>
      </div>

      <LembagaStatsCards stats={stats} isLoading={statsLoading} />
      <LembagaList />
    </div>
  );
}
