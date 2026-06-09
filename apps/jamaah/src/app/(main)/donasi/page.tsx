'use client';

import { useDonasiList, useDonasiStats } from '@/features/donasi/logic/use-donasi';
import { useTenant } from '@/lib/tenant-context';
import { useAuth } from '@/lib/auth-context';
import DonasiStatsCard from '@/features/donasi/ui/donasi-stats-card';
import DonasiForm from '@/features/donasi/ui/donasi-form';
import DonasiRiwayat from '@/features/donasi/ui/donasi-riwayat';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function DonasiPage() {
  const { lembagaId } = useTenant();
  const { user } = useAuth();

  const { data: donasiList, isLoading: listLoading } = useDonasiList(
    user?.id,
    lembagaId ?? undefined
  );
  const { data: stats, isLoading: statsLoading } = useDonasiStats(
    user?.id,
    lembagaId ?? undefined
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-4">
        <div className="flex items-center gap-3">
          <Link href="/" className="text-gray-500 hover:text-gray-700">
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <h1 className="text-xl font-bold text-gray-900">Donasi</h1>
        </div>
      </div>

      <div className="max-w-lg mx-auto px-4 py-6 space-y-6">
        {/* Stats */}
        <DonasiStatsCard stats={stats} isLoading={statsLoading} />

        {/* Form Donasi */}
        <DonasiForm />

        {/* Riwayat Donasi */}
        <DonasiRiwayat donasiList={donasiList ?? []} isLoading={listLoading} />
      </div>
    </div>
  );
}
