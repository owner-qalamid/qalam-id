'use client';

import { useDonasiList } from '@/features/donasi/logic/use-donasi';
import { useTenant } from '@/lib/tenant-context';
import { useAuth } from '@/lib/auth-context';
import DonasiRiwayat from '@/features/donasi/ui/donasi-riwayat';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function DonasiRiwayatPage() {
  const { lembagaId } = useTenant();
  const { user } = useAuth();

  const { data: donasiList, isLoading } = useDonasiList(
    user?.id,
    lembagaId ?? undefined
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-4">
        <div className="flex items-center gap-3">
          <Link href="/donasi" className="text-gray-500 hover:text-gray-700">
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <h1 className="text-xl font-bold text-gray-900">Riwayat Donasi</h1>
        </div>
      </div>

      <div className="max-w-lg mx-auto px-4 py-6">
        <DonasiRiwayat donasiList={donasiList ?? []} isLoading={isLoading} />
      </div>
    </div>
  );
}
