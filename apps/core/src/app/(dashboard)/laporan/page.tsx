'use client';

import LaporanList from '@/features/laporan/ui/laporan-list';

export default function LaporanPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Laporan & Export</h1>
        <p className="mt-1 text-sm text-gray-500">
          Lihat dan export data siswa, guru, absensi, dan keuangan
        </p>
      </div>

      <LaporanList />
    </div>
  );
}
