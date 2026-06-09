'use client';

import { DonasiForm } from '@/features/donasi/ui/donasi-form';

export default function DonasiBaruPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Donasi Baru</h1>
        <p className="mt-1 text-sm text-gray-500">
          Catat donasi yang masuk
        </p>
      </div>

      <DonasiForm />
    </div>
  );
}
