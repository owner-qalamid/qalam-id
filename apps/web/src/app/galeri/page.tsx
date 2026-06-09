import type { Metadata } from 'next';
import { Card, CardContent, Badge } from '@qalam/ui';
import { Image, Filter } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Galeri — Qalam.id',
  description:
    'Jelajahi galeri foto dan video kegiatan belajar mengajar, acara, dan aktivitas dari lembaga pendidikan Islam mitra Qalam.id di seluruh Indonesia.',
};

const DUMMY_GALERI = [
  {
    id: 1,
    judul: 'Kegiatan Belajar Mengajar Kelas Tahfidz',
    kategori: 'Akademik',
    thumbnail: null,
  },
  {
    id: 2,
    judul: 'Perayaan Hari Santri Nasional 2025',
    kategori: 'Acara',
    thumbnail: null,
  },
  {
    id: 3,
    judul: 'Kunjungan Edukasi ke Museum Islam',
    kategori: 'Edukasi',
    thumbnail: null,
  },
  {
    id: 4,
    judul: 'Pelatihan Guru Al-Qur\'an Metode Ummi',
    kategori: 'Pelatihan',
    thumbnail: null,
  },
  {
    id: 5,
    judul: 'Lomba Hafalan Al-Qur\'an Antar Kelas',
    kategori: 'Akademik',
    thumbnail: null,
  },
  {
    id: 6,
    judul: 'Bakti Sosial Pembersihan Masjid',
    kategori: 'Sosial',
    thumbnail: null,
  },
  {
    id: 7,
    judul: 'Seminar Parenting Islami',
    kategori: 'Acara',
    thumbnail: null,
  },
  {
    id: 8,
    judul: 'Outbond Santri di Alam Terbuka',
    kategori: 'Edukasi',
    thumbnail: null,
  },
  {
    id: 9,
    judul: 'Workshop Kaligrafi Arab',
    kategori: 'Pelatihan',
    thumbnail: null,
  },
];

const KATEGORI = ['Semua', 'Akademik', 'Acara', 'Edukasi', 'Pelatihan', 'Sosial'];

export default function GaleriPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="bg-gradient-to-br from-emerald-700 to-emerald-900 text-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Galeri</h1>
          <p className="mt-3 max-w-2xl text-emerald-100 text-lg">
            Dokumentasi kegiatan dan momen berharga dari lingkungan pendidikan Islam kami.
          </p>
        </div>
      </section>

      {/* Filter */}
      <section className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 overflow-x-auto pb-2">
          <Filter className="h-4 w-4 shrink-0 text-gray-500" />
          {KATEGORI.map((kat) => (
            <button
              key={kat}
              className="shrink-0 rounded-full border border-gray-300 px-4 py-1.5 text-sm font-medium text-gray-700 transition hover:bg-emerald-50 hover:border-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 aria-pressed:bg-emerald-600 aria-pressed:text-white aria-pressed:border-emerald-600"
              aria-pressed={kat === 'Semua'}
            >
              {kat}
            </button>
          ))}
        </div>
      </section>

      {/* Grid Galeri */}
      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
          {DUMMY_GALERI.map((item) => (
            <Card key={item.id} className="group overflow-hidden transition-shadow hover:shadow-lg">
              {/* Thumbnail Placeholder */}
              <div className="relative flex aspect-[4/3] items-center justify-center bg-gray-200">
                <Image className="h-12 w-12 text-gray-400" />
                <span className="sr-only">Thumbnail: {item.judul}</span>
              </div>
              <CardContent className="p-4">
                <Badge variant="secondary" className="mb-2">
                  {item.kategori}
                </Badge>
                <h3 className="font-semibold text-gray-900 line-clamp-2">{item.judul}</h3>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </main>
  );
}
