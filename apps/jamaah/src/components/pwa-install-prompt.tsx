'use client';

import { usePwaInstall } from '@/lib/pwa-register';
import { Download } from 'lucide-react';

export function PwaInstallPrompt() {
  const { isInstallable, install } = usePwaInstall();

  if (!isInstallable) return null;

  return (
    <div className="fixed bottom-24 left-4 right-4 z-40 animate-slide-up">
      <div className="flex items-center gap-3 rounded-xl bg-teal-600 px-4 py-3 text-white shadow-lg">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/20">
          <Download className="h-5 w-5" />
        </div>
        <div className="flex-1">
          <p className="text-sm font-medium">Install Qalam.id Jamaah</p>
          <p className="text-xs text-teal-100">
            Akses cepat dari layar utama
          </p>
        </div>
        <button
          onClick={install}
          className="rounded-lg bg-white px-4 py-2 text-sm font-semibold text-teal-700 transition-colors hover:bg-teal-50"
        >
          Install
        </button>
        {/* Close/dismiss could be added with state management */}
      </div>
    </div>
  );
}
