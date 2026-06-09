'use client';

import { useAuth } from '@/lib/auth-context';
import { CreditCard } from 'lucide-react';
import { useTagihanList, useTagihanStats } from '@/features/tagihan/logic/use-tagihan';
import TagihanList from '@/features/tagihan/ui/tagihan-list';
import TagihanStatsCard from '@/features/tagihan/ui/tagihan-stats-card';

export default function TagihanPage() {
  const { user } = useAuth();
  const { data: tagihanList, isLoading } = useTagihanList(user?.id);
  const { data: stats, isLoading: loadingStats } = useTagihanStats(user?.id);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="p-4">
          <h1 className="text-xl font-bold text-gray-900 flex items-center gap-2">
            <CreditCard className="w-5 h-5 text-emerald-600" />
            Tagihan
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Kelola pembayaran tagihan anak Anda
          </p>
        </div>
      </div>

      {/* Stats */}
      <TagihanStatsCard stats={stats} loading={loadingStats} />

      {/* List */}
      <TagihanList items={tagihanList ?? []} loading={isLoading} />
    </div>
  );
}
