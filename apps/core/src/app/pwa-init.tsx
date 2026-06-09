'use client';

import { useEffect } from 'react';
import { registerServiceWorker } from '@/lib/pwa-register';
import PwaInstallPrompt from '@/components/pwa-install-prompt';

export default function PwaInit() {
  useEffect(() => {
    registerServiceWorker();
  }, []);

  return <PwaInstallPrompt />;
}
