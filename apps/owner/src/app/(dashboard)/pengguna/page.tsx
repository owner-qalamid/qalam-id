'use client';

import { PenggunaList } from '@/features/pengguna/ui/pengguna-list';

export default function PenggunaPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Pengguna</h1>
        <p className="text-muted-foreground mt-1">
          Kelola seluruh pengguna di platform Qalam.id
        </p>
      </div>

      <PenggunaList />
    </div>
  );
}
