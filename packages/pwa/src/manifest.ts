export interface PWAConfig {
  name: string;
  shortName: string;
  description: string;
  themeColor: string;
  backgroundColor: string;
  display: 'standalone' | 'fullscreen' | 'minimal-ui' | 'browser';
  startUrl: string;
  scope: string;
  icons: Array<{
    src: string;
    sizes: string;
    type: string;
    purpose?: 'any' | 'maskable' | 'any maskable';
  }>;
}

export function generateManifest(config: PWAConfig) {
  return {
    name: config.name,
    short_name: config.shortName,
    description: config.description,
    start_url: config.startUrl,
    scope: config.scope,
    display: config.display,
    theme_color: config.themeColor,
    background_color: config.backgroundColor,
    orientation: 'portrait' as const,
    icons: config.icons,
    categories: ['education'],
    lang: 'id',
  };
}

export function getDefaultManifest(lembagaNama?: string): PWAConfig {
  return {
    name: lembagaNama ? `${lembagaNama} - Qalam.id` : 'Qalam.id',
    shortName: lembagaNama || 'Qalam',
    description: 'Platform administrasi digital untuk lembaga pendidikan',
    themeColor: '#16a34a',
    backgroundColor: '#ffffff',
    display: 'standalone',
    startUrl: '/',
    scope: '/',
    icons: [
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
      { src: '/icons/maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
}
