'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@qalam/ui';
import { WifiOff } from 'lucide-react';

export default function OfflinePage() {
  const router = useRouter();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-white px-6">
      <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gray-100">
        <WifiOff className="h-10 w-10 text-gray-400" />
      </div>
      <h1 className="mt-6 text-xl font-bold text-gray-900">
        Tidak Ada Koneksi
      </h1>
      <p className="mt-2 text-center text-sm text-gray-500">
        Kamu sedang offline. Beberapa fitur mungkin tidak tersedia.
        <br />
        Sambungkan kembali ke internet untuk melanjutkan.
      </p>
      <div className="mt-8 space-y-3">
        <Button
          className="w-full"
          onClick={() => window.location.reload()}
        >
          Coba Lagi
        </Button>
        <Button
          variant="outline"
          className="w-full"
          onClick={() => router.push('/')}
        >
          Kembali ke Beranda
        </Button>
      </div>
    </div>
  );
}
