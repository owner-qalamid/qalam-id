'use client';

import Link from 'next/link';
import { WifiOff } from 'lucide-react';
import { Button } from '@qalam/ui';

export default function OfflinePage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 p-4">
      <div className="w-full max-w-md text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gray-100">
          <WifiOff className="h-8 w-8 text-gray-400" />
        </div>
        <h1 className="mt-4 text-xl font-bold text-gray-900">
          Tidak Ada Koneksi Internet
        </h1>
        <p className="mt-2 text-sm text-gray-500">
          Anda sedang offline. Beberapa fitur mungkin tidak tersedia.
          Silakan periksa koneksi internet Anda dan coba lagi.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Button
            onClick={() => window.location.reload()}
            variant="outline"
          >
            Coba Lagi
          </Button>
          <Link href="/dashboard">
            <Button>Ke Dashboard</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
