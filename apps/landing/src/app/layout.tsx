import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Qalam.id — Platform Administrasi Digital Lembaga Pendidikan',
  description:
    'Platform administrasi digital untuk lembaga pendidikan Islam di Indonesia. Kelola data siswa, absensi, tagihan SPP, laporan keuangan, dan komunikasi orang tua dalam satu aplikasi. Mudah, aman, dan terintegrasi.',
  keywords: [
    'administrasi pendidikan',
    'manajemen lembaga islam',
    'TPQ',
    'madrasah',
    'pesantren',
    'absensi siswa',
    'tagihan SPP',
    'dashboard orang tua',
    'aplikasi pendidikan islam',
    'digitalisasi sekolah',
  ],
  openGraph: {
    title: 'Qalam.id — Platform Administrasi Digital Lembaga Pendidikan',
    description:
      'Administrasi lembaga pendidikan Islam jadi lebih mudah. Kelola siswa, absensi, tagihan, dan komunikasi dalam satu platform.',
    url: 'https://qalam.id',
    siteName: 'Qalam.id',
    locale: 'id_ID',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className="scroll-smooth">
      <body className={`${inter.className} antialiased`}>{children}</body>
    </html>
  );
}
