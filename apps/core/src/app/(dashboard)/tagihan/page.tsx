'use client';

import { TagihanStats } from '@/features/tagihan/ui/tagihan-stats';
import { TagihanList } from '@/features/tagihan/ui/tagihan-list';

export default function TagihanPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Tagihan</h1>
        <p className="mt-1 text-sm text-gray-500">
          Kelola tagihan dan pembayaran siswa
        </p>
      </div>

      <TagihanStats />
      <TagihanList />
    </div>
  );
}
