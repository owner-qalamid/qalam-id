import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Header from '@/components/header';
import Footer from '@/components/footer';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: {
    default: 'Qalam.id — Lembaga Pendidikan Islam',
    template: '%s | Qalam.id',
  },
  description:
    'Lembaga pendidikan Islam terpercaya — mencetak generasi berilmu, beriman, dan berakhlak mulia melalui program akademik, tahfidz, dan ekstrakurikuler unggulan.',
  keywords: [
    'pendidikan islam',
    'sekolah islam',
    'tahfidz quran',
    'qalam',
    'lembaga pendidikan',
    'pondok pesantren',
  ],
  openGraph: {
    title: 'Qalam.id — Lembaga Pendidikan Islam',
    description:
      'Lembaga pendidikan Islam terpercaya — mencetak generasi berilmu, beriman, dan berakhlak mulia.',
    url: 'https://qalam.id',
    siteName: 'Qalam.id',
    locale: 'id_ID',
    type: 'website',
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body className={`${inter.className} flex min-h-screen flex-col`}>
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
