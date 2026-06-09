'use client';

import { TagihanForm } from '@/features/tagihan/ui/tagihan-form';

export default function TagihanBaruPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Tagihan Baru</h1>
        <p className="mt-1 text-sm text-gray-500">
          Buat tagihan baru untuk siswa
        </p>
      </div>

      <TagihanForm />
    </div>
  );
}
