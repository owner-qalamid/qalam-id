'use client';

import { useEffect, useState, useCallback } from 'react';
import { Button } from '@qalam/ui';
import { Download } from 'lucide-react';
import { usePwaInstall } from '@/lib/pwa-register';

export default function PwaInstallPrompt() {
  const { isInstallable, install } = usePwaInstall();
  const [dismissed, setDismissed] = useState(false);

  if (!isInstallable || dismissed) return null;

  const handleInstall = async () => {
    const installed = await install();
    if (installed) {
      setDismissed(true);
    }
  };

  return (
    <div className="fixed bottom-4 left-4 right-4 z-50 mx-auto max-w-md animate-slide-up rounded-xl border border-teal-100 bg-white p-4 shadow-lg shadow-teal-100/50">
      <div className="flex items-start gap-3">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal-100 text-teal-600">
          <Download className="h-5 w-5" />
        </div>
        <div className="flex-1">
          <p className="text-sm font-semibold text-gray-900">
            Install Aplikasi Qalam.id
          </p>
          <p className="mt-0.5 text-xs text-gray-500">
            Instal untuk akses lebih cepat dan pengalaman offline
          </p>
          <div className="mt-3 flex items-center gap-2">
            <Button size="sm" onClick={handleInstall}>
              Install
            </Button>
            <button
              onClick={() => setDismissed(true)}
              className="rounded-md px-3 py-1.5 text-xs text-gray-500 transition-colors hover:bg-gray-100"
            >
              Nanti
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
