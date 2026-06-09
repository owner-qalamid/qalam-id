import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';
import PwaInit from './pwa-init';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Qalam.id — Aplikasi Pendidikan Multi-Tenant',
  description:
    'Aplikasi utama multi-tenant untuk mengelola pembelajaran, kurikulum, dan operasional lembaga pendidikan Islam.',
  manifest: '/manifest.json',
  other: {
    'theme-color': '#0d9488',
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <head>
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#0d9488" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="Qalam" />
        <link rel="apple-touch-icon" href="/icons/192x192.png" />
      </head>
      <body className={inter.className}>
        <Providers>
          {children}
          <PwaInit />
        </Providers>
      </body>
    </html>
  );
}
