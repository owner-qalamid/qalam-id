import Link from 'next/link';
import { Button, Card, CardContent, CardHeader, CardTitle } from '@qalam/ui';
import { BookOpen, Users, GraduationCap, Award, ArrowRight, CheckCircle, School, Heart, Star } from 'lucide-react';

export const metadata = {
  title: 'TPQ Al-Hikmah — Pusat Pendidikan Al-Qur\'an',
  description: 'TPQ Al-Hikmah adalah pusat pendidikan Al-Qur\'an yang menyediakan program tahsin, tahfidz, dan kajian Islam untuk semua usia.',
  openGraph: { title: 'TPQ Al-Hikmah', description: 'Pusat Pendidikan Al-Qur\'an' },
};

const stats = [
  { icon: Users, label: 'Siswa Aktif', value: '250+' },
  { icon: GraduationCap, label: 'Tenaga Pengajar', value: '18' },
  { icon: BookOpen, label: 'Program', value: '6' },
  { icon: Award, label: 'Alumni', value: '500+' },
];

const programs = [
  { icon: BookOpen, title: 'Tahsin Al-Qur\'an', desc: 'Perbaikan bacaan Al-Qur\'an sesuai tajwid untuk semua level.', color: 'bg-emerald-100 text-emerald-700' },
  { icon: Star, title: 'Tahfidz Al-Qur\'an', desc: 'Program hafalan Al-Qur\'an dengan target 1-5 juz per tahun.', color: 'bg-amber-100 text-amber-700' },
  { icon: Heart, title: 'Kajian Islam', desc: 'Kajian rutin tentang aqidah, fiqih, dan akhlak Islamiyah.', color: 'bg-rose-100 text-rose-700' },
];

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-br from-emerald-600 to-teal-700 text-white">
        <div className="mx-auto max-w-6xl px-4 py-20 text-center">
          <h1 className="text-4xl font-bold md:text-5xl">
            Selamat Datang di TPQ Al-Hikmah
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-emerald-100">
            Membentuk generasi Qur\'ani yang berakhlak mulia, cerdas, dan mandiri melalui pendidikan Al-Qur\'an yang berkualitas.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button size="lg" className="bg-white text-emerald-700 hover:bg-emerald-50">
              <Link href="/pendaftaran">Daftar Sekarang</Link>
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-emerald-500">
              <Link href="/program">Lihat Program →</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="mx-auto max-w-6xl px-4 -mt-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => (
            <Card key={s.label} className="text-center shadow-lg">
              <CardContent className="py-6">
                <s.icon className="mx-auto h-8 w-8 text-emerald-600" />
                <p className="mt-2 text-2xl font-bold text-gray-900">{s.value}</p>
                <p className="text-sm text-gray-500">{s.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Visi Misi */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-center text-3xl font-bold text-gray-900">Visi & Misi</h2>
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Star className="h-5 w-5 text-emerald-600" /> Visi
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 leading-relaxed">
                Menjadi lembaga pendidikan Al-Qur\'an terdepan yang melahirkan generasi Qur\'ani,
                berakhlak mulia, dan berkontribusi positif bagi masyarakat.
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-emerald-600" /> Misi
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-gray-600">
                <li className="flex gap-2">✓ Menyelenggarakan pendidikan Al-Qur\'an yang berkualitas</li>
                <li className="flex gap-2">✓ Membina akhlak mulia melalui keteladanan</li>
                <li className="flex gap-2">✓ Mengembangkan bakat dan potensi santri</li>
                <li className="flex gap-2">✓ Menjalin kerjasama dengan orang tua dan masyarakat</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Program Unggulan */}
      <section className="bg-gray-50 py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-center text-3xl font-bold text-gray-900">Program Unggulan</h2>
          <p className="mt-2 text-center text-gray-500">Program pendidikan yang kami tawarkan</p>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {programs.map((p) => (
              <Card key={p.title} className="hover:shadow-lg transition-shadow">
                <CardContent className="py-6 text-center">
                  <div className={`mx-auto flex h-14 w-14 items-center justify-center rounded-full ${p.color}`}>
                    <p.icon className="h-7 w-7" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-gray-900">{p.title}</h3>
                  <p className="mt-2 text-sm text-gray-500">{p.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/program" className="inline-flex items-center gap-1 text-emerald-600 hover:text-emerald-700 font-medium">
              Lihat Semua Program <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-emerald-600 to-teal-600 py-16 text-white">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <h2 className="text-3xl font-bold">Siap Bergabung?</h2>
          <p className="mt-2 text-emerald-100">Daftarkan putra-putri Anda sekarang juga</p>
          <div className="mt-6">
            <Button size="lg" className="bg-white text-emerald-700 hover:bg-emerald-50">
              <Link href="/pendaftaran">Daftar Sekarang</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
