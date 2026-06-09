import type { Metadata } from 'next';
import Link from 'next/link';
import { Card, CardContent, Badge } from '@qalam/ui';
import { Calendar, ChevronLeft, ChevronRight, FileText } from 'lucide-react';
import { formatDate } from '@qalam/utils';

export const metadata: Metadata = {
  title: 'Berita — Qalam.id',
  description:
    'Berita dan informasi terbaru seputar kegiatan, pengumuman, dan perkembangan dari Qalam.id serta lembaga pendidikan mitra di seluruh Indonesia.',
};

const DUMMY_BERITA = [
  {
    id: 1,
    judul: 'Qalam.id Resmi Meluncurkan Fitur Baru untuk Manajemen Santri',
    excerpt:
      'Platform pendidikan multi-tenant Qalam.id menghadirkan fitur terbaru yang memudahkan pengelolaan data santri secara digital dan terintegrasi.',
    tanggal: '2026-06-05',
    kategori: 'Pengumuman',
  },
  {
    id: 2,
    judul: 'Workshop Digitalisasi Pondok Pesantren Dihadiri 200+ Peserta',
    excerpt:
      'Acara workshop digitalisasi pondok pesantren yang digelar Qalam.id bersama Kementerian Agama berlangsung sukses dengan antusiasme tinggi.',
    tanggal: '2026-05-28',
    kategori: 'Acara',
  },
  {
    id: 3,
    judul: 'Kemitraan Baru: 15 Madrasah Bergabung dengan Qalam.id',
    excerpt:
      'Sebanyak 15 madrasah dari berbagai daerah resmi bergabung dengan platform Qalam.id untuk mendukung proses belajar mengajar berbasis digital.',
    tanggal: '2026-05-20',
    kategori: 'Kemitraan',
  },
  {
    id: 4,
    judul: 'Tips Memilih Platform Pendidikan Digital untuk Lembaga Islam',
    excerpt:
      'Artikel ini membahas kriteria penting dalam memilih platform pendidikan digital yang sesuai dengan kebutuhan lembaga pendidikan Islam.',
    tanggal: '2026-05-12',
    kategori: 'Edukasi',
  },
  {
    id: 5,
    judul: 'Sukses! Rapor Digital Qalam.id Digunakan 5.000+ Santri',
    excerpt:
      'Fitur rapor digital Qalam.id mencapai tonggak baru dengan lebih dari 5.000 santri telah menggunakan layanan ini di semester ganjil.',
    tanggal: '2026-05-05',
    kategori: 'Pengumuman',
  },
  {
    id: 6,
    judul: 'Kolaborasi Qalam.id dengan Lembaga Tahfidz Al-Qur\'an Nasional',
    excerpt:
      'Qalam.id menjalin kerja sama strategis dengan lembaga tahfidz nasional untuk menyediakan kurikulum dan pelacakan hafalan terintegrasi.',
    tanggal: '2026-04-28',
    kategori: 'Kemitraan',
  },
];

const TOTAL_PAGES = 3;
const CURRENT_PAGE = 1;

export default function BeritaPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="bg-gradient-to-br from-blue-700 to-blue-900 text-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Berita</h1>
          <p className="mt-3 max-w-2xl text-blue-100 text-lg">
            Informasi terbaru seputar kegiatan, pengumuman, dan perkembangan Qalam.id.
          </p>
        </div>
      </section>

      {/* Grid Berita */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {DUMMY_BERITA.map((item) => (
            <Link key={item.id} href={`/berita/${item.id}`} className="group">
              <Card className="h-full transition-shadow hover:shadow-lg">
                {/* Image Placeholder */}
                <div className="flex aspect-[16/9] items-center justify-center rounded-t-lg bg-gray-200">
                  <FileText className="h-10 w-10 text-gray-400" />
                </div>
                <CardContent className="flex flex-col gap-2 p-5">
                  <Badge variant="secondary" className="w-fit">
                    {item.kategori}
                  </Badge>
                  <h2 className="font-semibold text-gray-900 line-clamp-2 group-hover:text-blue-600 transition-colors">
                    {item.judul}
                  </h2>
                  <p className="text-sm text-gray-500 line-clamp-2">{item.excerpt}</p>
                  <div className="mt-auto flex items-center gap-1.5 pt-2 text-xs text-gray-400">
                    <Calendar className="h-3.5 w-3.5" />
                    <time dateTime={item.tanggal}>{formatDate(item.tanggal)}</time>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        {/* Pagination (Dummy) */}
        <nav className="mt-10 flex items-center justify-center gap-2" aria-label="Navigasi halaman">
          <button
            disabled
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-gray-300 text-gray-400 disabled:opacity-40"
            aria-label="Halaman sebelumnya"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          {Array.from({ length: TOTAL_PAGES }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              className={`inline-flex h-9 w-9 items-center justify-center rounded-md border text-sm font-medium transition ${
                page === CURRENT_PAGE
                  ? 'border-blue-600 bg-blue-600 text-white'
                  : 'border-gray-300 text-gray-700 hover:bg-blue-50'
              }`}
              aria-current={page === CURRENT_PAGE ? 'page' : undefined}
            >
              {page}
            </button>
          ))}
          <button
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-gray-300 text-gray-700 hover:bg-blue-50"
            aria-label="Halaman berikutnya"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </nav>
      </section>
    </main>
  );
}
