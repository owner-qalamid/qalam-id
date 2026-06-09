import type { Metadata } from 'next';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, Button, Badge } from '@qalam/ui';
import {
  CheckCircle,
  ClipboardList,
  GraduationCap,
  Users,
  DollarSign,
  FileText,
  ArrowRight,
  Check,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Pendaftaran — Qalam.id',
  description:
    'Informasi lengkap Penerimaan Santri Baru (PSB) Qalam.id. Cek persyaratan, alur pendaftaran, dan biaya pendidikan untuk tahun ajaran 2026/2027.',
};

const PERSYARATAN = [
  'Fotokopi Akta Kelahiran (2 lembar)',
  'Fotokopi Kartu Keluarga (2 lembar)',
  'Pas foto 3×4 latar biru (4 lembar)',
  'Fotokopi Ijazah/SKHUN (legalisir)',
  'Surat Keterangan Sehat dari dokter',
  'Surat Rekomendasi dari guru mengaji/TPA',
  'Mengisi formulir pendaftaran secara online',
  'Membayar biaya pendaftaran',
];

const ALUR_PENDAFTARAN = [
  {
    langkah: 1,
    judul: 'Daftar Online',
    deskripsi: 'Isi formulir pendaftaran secara online melalui website Qalam.id.',
    icon: FileText,
  },
  {
    langkah: 2,
    judul: 'Verifikasi Berkas',
    deskripsi: 'Unggah dokumen persyaratan dan tunggu verifikasi dari tim admin.',
    icon: ClipboardList,
  },
  {
    langkah: 3,
    judul: 'Tes Seleksi',
    deskripsi: 'Ikuti tes akademik dan wawancara sesuai jadwal yang ditentukan.',
    icon: GraduationCap,
  },
  {
    langkah: 4,
    judul: 'Pengumuman',
    deskripsi: 'Hasil seleksi akan diumumkan melalui website dan email terdaftar.',
    icon: Users,
  },
  {
    langkah: 5,
    judul: 'Daftar Ulang',
    deskripsi: 'Lakukan daftar ulang dan pembayaran biaya pendidikan untuk mengkonfirmasi tempat.',
    icon: CheckCircle,
  },
];

const RINCIAN_BIAYA = [
  { item: 'Biaya Pendaftaran', nominal: 'Rp 250.000' },
  { item: 'Biaya Seragam & Perlengkapan', nominal: 'Rp 1.500.000' },
  { item: 'SPP Bulanan', nominal: 'Rp 500.000 / bulan' },
  { item: 'Biaya Kegiatan & Ekstrakurikuler', nominal: 'Rp 300.000 / semester' },
  { item: 'Biaya Makan (Asrama)', nominal: 'Rp 750.000 / bulan' },
  { item: 'Biaya Pembangunan', nominal: 'Rp 2.000.000 (sekali)' },
];

export default function PendaftaranPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="bg-gradient-to-br from-amber-700 to-amber-900 text-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Penerimaan Santri Baru
          </h1>
          <p className="mt-3 max-w-2xl text-amber-100 text-lg">
            Informasi lengkap PSB Qalam.id tahun ajaran 2026/2027. Bergabunglah bersama kami
            untuk pendidikan Islam yang berkualitas dan terintegrasi.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-3">
          {/* Left — 2/3 */}
          <div className="space-y-10 lg:col-span-2">
            {/* Informasi PSB */}
            <section>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-xl">
                    <GraduationCap className="h-6 w-6 text-amber-600" />
                    Informasi Penerimaan Santri Baru
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-gray-700 leading-relaxed">
                  <p>
                    Qalam.id membuka pendaftaran santri baru untuk tahun ajaran 2026/2027.
                    Kami menerima calon santri dari seluruh Indonesia untuk jenjang pendidikan
                    tingkat dasar dan menengah (SD/MI — SMP/MTS).
                  </p>
                  <p>
                    Pendidikan di Qalam.id mengintegrasikan kurikulum nasional dengan
                    pendidikan Islam yang komprehensif, mencakup tahfidz Al-Qur&apos;an,
                    bahasa Arab, dan akhlak Islami. Kami berkomitmen untuk mencetak generasi
                    yang cerdas secara intelektual dan kuat secara spiritual.
                  </p>
                  <div className="grid gap-4 sm:grid-cols-3">
                    <div className="rounded-lg bg-amber-50 p-4 text-center">
                      <p className="text-2xl font-bold text-amber-700">200+</p>
                      <p className="text-xs text-gray-600">Lembaga Mitra</p>
                    </div>
                    <div className="rounded-lg bg-amber-50 p-4 text-center">
                      <p className="text-2xl font-bold text-amber-700">5.000+</p>
                      <p className="text-xs text-gray-600">Santri Aktif</p>
                    </div>
                    <div className="rounded-lg bg-amber-50 p-4 text-center">
                      <p className="text-2xl font-bold text-amber-700">34</p>
                      <p className="text-xs text-gray-600">Provinsi</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </section>

            {/* Persyaratan */}
            <section>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-xl">
                    <ClipboardList className="h-6 w-6 text-amber-600" />
                    Persyaratan Pendaftaran
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {PERSYARATAN.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <Check className="mt-0.5 h-5 w-5 shrink-0 text-green-500" />
                        <span className="text-gray-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </section>

            {/* Alur Pendaftaran */}
            <section>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-xl">
                    <ArrowRight className="h-6 w-6 text-amber-600" />
                    Alur Pendaftaran
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ol className="space-y-6">
                    {ALUR_PENDAFTARAN.map((step) => {
                      const Icon = step.icon;
                      return (
                        <li key={step.langkah} className="flex gap-4">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-100 text-amber-700 font-bold text-sm">
                            {step.langkah}
                          </div>
                          <div className="min-w-0">
                            <h3 className="font-semibold text-gray-900">{step.judul}</h3>
                            <p className="text-sm text-gray-600">{step.deskripsi}</p>
                          </div>
                        </li>
                      );
                    })}
                  </ol>
                </CardContent>
              </Card>
            </section>

            {/* Biaya */}
            <section>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-xl">
                    <DollarSign className="h-6 w-6 text-amber-600" />
                    Rincian Biaya Pendidikan
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm text-gray-700">
                      <thead>
                        <tr className="border-b border-gray-200">
                          <th className="py-3 text-left font-semibold text-gray-900">Item</th>
                          <th className="py-3 text-right font-semibold text-gray-900">Nominal</th>
                        </tr>
                      </thead>
                      <tbody>
                        {RINCIAN_BIAYA.map((item) => (
                          <tr key={item.item} className="border-b border-gray-100 last:border-0">
                            <td className="py-3">{item.item}</td>
                            <td className="py-3 text-right font-medium">{item.nominal}</td>
                          </tr>
                        ))}
                      </tbody>
                      <tfoot>
                        <tr className="border-t-2 border-gray-300">
                          <td className="py-3 font-bold text-gray-900">Total Awal</td>
                          <td className="py-3 text-right font-bold text-amber-700">Rp 5.300.000</td>
                        </tr>
                      </tfoot>
                    </table>
                  </div>
                  <p className="mt-3 text-xs text-gray-500">
                    * Biaya dapat berubah sewaktu-waktu. Hubungi kami untuk informasi terbaru.
                  </p>
                </CardContent>
              </Card>
            </section>
          </div>

          {/* Right — Sidebar / CTA */}
          <div className="space-y-6">
            <Card className="sticky top-6 border-amber-200">
              <CardHeader>
                <CardTitle className="text-lg">Mulai Pendaftaran</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-gray-600">
                  Pendaftaran santri baru tahun ajaran 2026/2027 telah dibuka. Segera daftarkan
                  putra-putri Anda.
                </p>
                <Badge variant="success" className="w-fit">
                  Pendaftaran Dibuka
                </Badge>
                <p className="text-xs text-gray-500">
                  Periode pendaftaran: 1 Juni — 31 Agustus 2026
                </p>
                <Link href="/daftar">
                  <Button className="w-full gap-2">
                    Daftar Sekarang
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <div className="rounded-lg bg-gray-50 p-3 text-xs text-gray-500">
                  <p className="font-medium text-gray-700">Butuh bantuan?</p>
                  <p>Hubungi kami di (021) 1234 567 atau info@qalam.id</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </main>
  );
}
