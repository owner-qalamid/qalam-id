'use client';

import { useState } from 'react';

/* ───────────────────────────── DATA ───────────────────────────── */

const painPoints = [
  {
    emoji: '📝',
    title: 'Entri Data Manual',
    desc: 'Menghabiskan berjam-jam menginput data siswa secara manual ke spreadsheet yang rentan salah.',
  },
  {
    emoji: '📂',
    title: 'Data Tersebar',
    desc: 'Informasi siswa, pembayaran, dan absensi tersebar di banyak file Excel yang sulit dilacak.',
  },
  {
    emoji: '💸',
    title: 'Tagihan Terlambat',
    desc: 'Sulit memantau pembayaran SPP dan SPP yang menunggak tanpa sistem yang terintegrasi.',
  },
  {
    emoji: '📵',
    title: 'Komunikasi Terputus',
    desc: 'Orang tua tidak mendapat informasi real-time tentang kehadiran dan perkembangan anak.',
  },
];

const features = [
  {
    emoji: '📚',
    title: 'Data Siswa',
    desc: 'Database siswa lengkap dengan data pribadi, riwayat pendidikan, dan dokumen digital.',
  },
  {
    emoji: '✅',
    title: 'Absensi Digital',
    desc: 'Catat kehadiran siswa secara digital dengan laporan real-time untuk guru dan orang tua.',
  },
  {
    emoji: '💰',
    title: 'Tagihan & Pembayaran',
    desc: 'Kelola tagihan SPP, uang gedung, dan pembayaran lainnya dengan notifikasi otomatis.',
  },
  {
    emoji: '📊',
    title: 'Laporan Keuangan',
    desc: 'Dashboard keuangan lengkap dengan laporan pemasukan, pengeluaran, dan arus kas.',
  },
  {
    emoji: '📱',
    title: 'Dashboard Orang Tua',
    desc: 'Akses orang tua untuk melihat kehadiran, nilai, tagihan, dan pengumuman sekolah.',
  },
  {
    emoji: '📢',
    title: 'Broadcast & Pengumuman',
    desc: 'Kirim pengumuman massal via WhatsApp dan notifikasi push ke seluruh wali siswa.',
  },
  {
    emoji: '🔒',
    title: 'Keamanan Data',
    desc: 'Data terenkripsi dan backup otomatis. Kepatuhan terhadap standar keamanan data.',
  },
  {
    emoji: '📈',
    title: 'Dashboard Analitik',
    desc: 'Visualisasi data interaktif untuk monitoring kinerja lembaga secara keseluruhan.',
  },
];

const workflowSteps = [
  { num: '01', title: 'Daftar', desc: 'Buat akun gratis lembaga Anda dalam 2 menit.' },
  { num: '02', title: 'Setup', desc: 'Konfigurasi jenjang, kelas, dan tahun ajaran.' },
  { num: '03', title: 'Input Data', desc: 'Import data siswa dari Excel atau input manual.' },
  { num: '04', title: 'Kelola', desc: 'Atur absensi, tagihan, dan operasional harian.' },
  { num: '05', title: 'Monitor', desc: 'Pantau laporan dan analitik secara real-time.' },
];

const starterFeatures = [
  'Maksimal 100 siswa',
  'Data siswa & absensi',
  'Tagihan SPP dasar',
  'Laporan sederhana',
  'Dukungan email',
];

const premiumFeatures = [
  'Maksimal 1.000 siswa',
  'Semua fitur Starter',
  'Dashboard orang tua',
  'Broadcast WhatsApp',
  'Laporan keuangan lengkap',
  'Analitik & visualisasi',
  'Export PDF & Excel',
  'Dukungan prioritas 24/7',
  'API akses',
  'Backup harian',
];

const testimonials = [
  {
    school: 'TPQ Al-Hikmah',
    name: 'Ustadz Ahmad Fauzi',
    role: 'Ketua Yayasan',
    quote:
      'Sebelum pakai Qalam.id, kami masih pakai buku tulis untuk absensi. Sekarang semua terdata rapi dan orang tua bisa langsung cek kehadiran anak dari HP.',
    rating: 5,
  },
  {
    school: 'Madrasah Darul Ilmi',
    name: 'Ibu Hj. Siti Nurhaliza',
    role: 'Kepala Madrasah',
    quote:
      'Tagihan SPP yang dulu sering telat, sekarang tertagih tepat waktu berkat notifikasi otomatis. Administrasi jadi 3x lebih efisien!',
    rating: 5,
  },
  {
    school: 'Pesantren Nurul Huda',
    name: 'KH. Muhammad Ridwan',
    role: 'Pengasuh Pesantren',
    quote:
      'Dengan 500+ santri, Qalam.id membantu kami mengelola data dengan sangat baik. Laporan keuangan yang dulunya memakan waktu berhari-hari, sekarang selesai dalam hitungan menit.',
    rating: 5,
  },
];

const faqs = [
  {
    q: 'Apakah Qalam.id benar-benar gratis?',
    a: 'Ya! Paket Starter kami gratis selamanya untuk lembaga dengan maksimal 100 siswa. Tidak ada biaya tersembunyi atau kartu kredit yang diperlukan untuk memulai.',
  },
  {
    q: 'Bagaimana keamanan data siswa kami?',
    a: 'Kami menggunakan enkripsi AES-256 untuk semua data, server berlokasi di Indonesia, backup otomatis harian, dan mematuhi standar keamanan data Indonesia.',
  },
  {
    q: 'Bisa diakses dari berbagai perangkat?',
    a: 'Tentu! Qalam.id bisa diakses dari browser di laptop, tablet, atau smartphone. Tidak perlu install aplikasi tambahan — cukup buka browser.',
  },
  {
    q: 'Bagaimana jika kami sudah punya data di Excel?',
    a: 'Kami menyediakan fitur import dari file Excel/CSV. Cukup upload file Anda, dan sistem akan memvalidasi serta mengimport data secara otomatis.',
  },
  {
    q: 'Apakah ada pelatihan untuk menggunakan platform?',
    a: 'Ya, kami menyediakan video tutorial, dokumentasi lengkap, dan sesi onboarding gratis. Untuk paket Premium, tersedia dukungan onboarding khusus.',
  },
];

/* ─────────────────────────── COMPONENT ─────────────────────────── */

export default function LandingPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <main className="min-h-screen bg-white text-zinc-900">
      {/* ─── NAVBAR ─── */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-lg border-b border-zinc-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <a href="#" className="flex items-center gap-2">
              <span className="text-2xl">☪</span>
              <span className="text-xl font-bold text-green-600">
                Qalam<span className="text-zinc-900">.id</span>
              </span>
            </a>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              <a
                href="#fitur"
                className="text-sm font-medium text-zinc-600 hover:text-green-600 transition-colors"
              >
                Fitur
              </a>
              <a
                href="#harga"
                className="text-sm font-medium text-zinc-600 hover:text-green-600 transition-colors"
              >
                Harga
              </a>
              <a
                href="#testimoni"
                className="text-sm font-medium text-zinc-600 hover:text-green-600 transition-colors"
              >
                Testimoni
              </a>
              <a
                href="#faq"
                className="text-sm font-medium text-zinc-600 hover:text-green-600 transition-colors"
              >
                FAQ
              </a>
              <a
                href="#cta"
                className="inline-flex items-center rounded-lg bg-green-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-green-700 transition-colors"
              >
                Mulai Gratis
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 rounded-lg hover:bg-zinc-100 transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              <svg
                className="h-6 w-6 text-zinc-700"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden pb-4 border-t border-zinc-100 mt-2 pt-4 space-y-3">
              <a
                href="#fitur"
                className="block text-sm font-medium text-zinc-600 hover:text-green-600"
                onClick={() => setMobileMenuOpen(false)}
              >
                Fitur
              </a>
              <a
                href="#harga"
                className="block text-sm font-medium text-zinc-600 hover:text-green-600"
                onClick={() => setMobileMenuOpen(false)}
              >
                Harga
              </a>
              <a
                href="#testimoni"
                className="block text-sm font-medium text-zinc-600 hover:text-green-600"
                onClick={() => setMobileMenuOpen(false)}
              >
                Testimoni
              </a>
              <a
                href="#faq"
                className="block text-sm font-medium text-zinc-600 hover:text-green-600"
                onClick={() => setMobileMenuOpen(false)}
              >
                FAQ
              </a>
              <a
                href="#cta"
                className="inline-flex items-center rounded-lg bg-green-600 px-5 py-2.5 text-sm font-semibold text-white"
                onClick={() => setMobileMenuOpen(false)}
              >
                Mulai Gratis
              </a>
            </div>
          )}
        </div>
      </nav>

      {/* ─── HERO SECTION ─── */}
      <section className="relative overflow-hidden pt-24 pb-16 sm:pt-32 sm:pb-24 lg:pt-40 lg:pb-32">
        {/* Decorative background */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50 opacity-80 blur-3xl" />
          <div className="absolute top-20 right-0 w-[400px] h-[400px] rounded-full bg-gradient-to-bl from-green-100/40 to-transparent blur-2xl" />
          <div className="absolute bottom-0 left-0 w-[300px] h-[300px] rounded-full bg-gradient-to-tr from-emerald-100/30 to-transparent blur-2xl" />
          {/* Geometric accent */}
          <div className="absolute top-32 left-10 opacity-[0.03] text-[200px] select-none pointer-events-none">
            ☪
          </div>
          <div className="absolute bottom-10 right-10 opacity-[0.03] text-[160px] select-none pointer-events-none">
            🕌
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-green-50 border border-green-100 px-4 py-1.5 mb-6">
            <span className="text-sm">🌿</span>
            <span className="text-sm font-medium text-green-700">
              Platform #1 Administrasi Pendidikan Islam
            </span>
          </div>

          <h1 className="mx-auto max-w-4xl text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-zinc-900 leading-tight">
            Administrasi Lembaga Pendidikan,{' '}
            <span className="text-green-600">Jadi Lebih Mudah</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg sm:text-xl text-zinc-600 leading-relaxed">
            Kelola data siswa, absensi, tagihan SPP, dan komunikasi orang tua dalam satu
            platform digital yang aman dan mudah digunakan. Dirancang khusus untuk TPQ,
            Madrasah, dan Pesantren di Indonesia.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#cta"
              className="inline-flex items-center rounded-lg bg-green-600 px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-green-600/25 hover:bg-green-700 transition-all hover:shadow-xl hover:shadow-green-600/30"
            >
              Mulai Gratis ✨
            </a>
            <a
              href="#fitur"
              className="inline-flex items-center rounded-lg border border-zinc-200 bg-white px-8 py-3.5 text-base font-semibold text-zinc-700 shadow-sm hover:bg-zinc-50 transition-all"
            >
              Lihat Demo →
            </a>
          </div>

          {/* Trust badges */}
          <div className="mt-16 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-sm text-zinc-500">
            <span className="flex items-center gap-1.5">
              <span className="text-green-600">✓</span> Gratis selamanya
            </span>
            <span className="flex items-center gap-1.5">
              <span className="text-green-600">✓</span> Tanpa kartu kredit
            </span>
            <span className="flex items-center gap-1.5">
              <span className="text-green-600">✓</span> Setup 2 menit
            </span>
            <span className="flex items-center gap-1.5">
              <span className="text-green-600">✓</span> Data aman di Indonesia
            </span>
          </div>
        </div>
      </section>

      {/* ─── PAIN POINTS ─── */}
      <section className="py-16 sm:py-24 bg-zinc-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-green-600 mb-3">
              Masalah yang Sering Dihadapi
            </h2>
            <p className="text-3xl sm:text-4xl font-bold text-zinc-900">
              Masih Mengalami Ini?
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {painPoints.map((item, i) => (
              <div
                key={i}
                className="group rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm hover:shadow-md hover:border-red-200 transition-all duration-300"
              >
                <div className="text-4xl mb-4">{item.emoji}</div>
                <h3 className="text-lg font-semibold text-zinc-900 mb-2">{item.title}</h3>
                <p className="text-sm text-zinc-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FEATURES ─── */}
      <section id="fitur" className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-green-600 mb-3">
              Fitur Unggulan
            </h2>
            <p className="text-3xl sm:text-4xl font-bold text-zinc-900">
              Semua yang Anda Butuhkan
            </p>
            <p className="mt-4 text-lg text-zinc-600 max-w-2xl mx-auto">
              Satu platform untuk mengelola seluruh operasional lembaga pendidikan Anda.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((item, i) => (
              <div
                key={i}
                className="group rounded-2xl border border-zinc-100 bg-white p-6 shadow-sm hover:shadow-lg hover:border-green-200 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-green-50 text-2xl mb-4 group-hover:bg-green-100 transition-colors">
                  {item.emoji}
                </div>
                <h3 className="text-lg font-semibold text-zinc-900 mb-2">{item.title}</h3>
                <p className="text-sm text-zinc-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── WORKFLOW ─── */}
      <section className="py-16 sm:py-24 bg-gradient-to-b from-green-50/50 to-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-green-600 mb-3">
              Cara Kerja
            </h2>
            <p className="text-3xl sm:text-4xl font-bold text-zinc-900">
              Mulai dalam 5 Langkah Mudah
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-4">
            {workflowSteps.map((step, i) => (
              <div key={i} className="relative flex flex-col items-center text-center">
                {/* Connector line (hidden on mobile, shown on lg) */}
                {i < workflowSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-[60%] w-[80%] h-[2px] bg-gradient-to-r from-green-300 to-green-100" />
                )}
                <div className="relative z-10 flex items-center justify-center w-16 h-16 rounded-full bg-green-600 text-white text-xl font-bold shadow-lg shadow-green-600/30 mb-4">
                  {step.num}
                </div>
                <h3 className="text-lg font-semibold text-zinc-900 mb-1">{step.title}</h3>
                <p className="text-sm text-zinc-600 max-w-[180px]">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── PRICING ─── */}
      <section id="harga" className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-green-600 mb-3">
              Harga Transparan
            </h2>
            <p className="text-3xl sm:text-4xl font-bold text-zinc-900">
              Pilih Paket yang Sesuai
            </p>
            <p className="mt-4 text-lg text-zinc-600">
              Mulai gratis, upgrade kapan saja sesuai kebutuhan.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Starter */}
            <div className="rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-2xl">🌱</span>
                <h3 className="text-xl font-bold text-zinc-900">Starter</h3>
              </div>
              <div className="mb-6">
                <span className="text-4xl font-bold text-zinc-900">Gratis</span>
                <span className="text-zinc-500 ml-2">selamanya</span>
              </div>
              <p className="text-sm text-zinc-600 mb-6">
                Cocok untuk TPQ dan lembaga kecil yang baru memulai digitalisasi.
              </p>
              <a
                href="#cta"
                className="block w-full rounded-lg border border-green-600 bg-white px-4 py-3 text-center text-sm font-semibold text-green-600 hover:bg-green-50 transition-colors"
              >
                Mulai Gratis
              </a>
              <ul className="mt-8 space-y-3">
                {starterFeatures.map((f, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-zinc-700">
                    <span className="text-green-600 mt-0.5">✓</span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            {/* Premium */}
            <div className="relative rounded-2xl border-2 border-green-600 bg-white p-8 shadow-lg shadow-green-600/10">
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                <span className="inline-block rounded-full bg-green-600 px-4 py-1 text-xs font-semibold text-white">
                  Paling Populer
                </span>
              </div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-2xl">🚀</span>
                <h3 className="text-xl font-bold text-zinc-900">Premium</h3>
              </div>
              <div className="mb-6">
                <span className="text-4xl font-bold text-zinc-900">Rp 299rb</span>
                <span className="text-zinc-500 ml-2">/bulan</span>
              </div>
              <p className="text-sm text-zinc-600 mb-6">
                Untuk madrasah dan pesantren dengan kebutuhan administrasi lengkap.
              </p>
              <a
                href="#cta"
                className="block w-full rounded-lg bg-green-600 px-4 py-3 text-center text-sm font-semibold text-white shadow-md shadow-green-600/25 hover:bg-green-700 transition-colors"
              >
                Coba 14 Hari Gratis
              </a>
              <ul className="mt-8 space-y-3">
                {premiumFeatures.map((f, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-zinc-700">
                    <span className="text-green-600 mt-0.5">✓</span>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ─── TESTIMONIALS ─── */}
      <section id="testimoni" className="py-16 sm:py-24 bg-zinc-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-green-600 mb-3">
              Testimoni
            </h2>
            <p className="text-3xl sm:text-4xl font-bold text-zinc-900">
              Dipercaya Ratusan Lembaga
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div
                key={i}
                className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <span key={j} className="text-yellow-400 text-lg">
                      ★
                    </span>
                  ))}
                </div>
                <blockquote className="text-sm text-zinc-700 leading-relaxed mb-6">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <div className="border-t border-zinc-100 pt-4">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full bg-green-100 text-green-700 font-semibold text-sm">
                      {t.school.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-zinc-900">{t.name}</p>
                      <p className="text-xs text-zinc-500">
                        {t.role} — {t.school}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FAQ ─── */}
      <section id="faq" className="py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-green-600 mb-3">
              FAQ
            </h2>
            <p className="text-3xl sm:text-4xl font-bold text-zinc-900">
              Pertanyaan yang Sering Diajukan
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className="rounded-xl border border-zinc-200 bg-white overflow-hidden"
              >
                <button
                  className="flex w-full items-center justify-between px-6 py-4 text-left"
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                >
                  <span className="text-sm font-semibold text-zinc-900 pr-4">{faq.q}</span>
                  <span
                    className={`flex-shrink-0 text-zinc-400 transition-transform duration-200 ${
                      openFaq === i ? 'rotate-180' : ''
                    }`}
                  >
                    <svg
                      className="h-5 w-5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </span>
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-4">
                    <p className="text-sm text-zinc-600 leading-relaxed">{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA SECTION ─── */}
      <section id="cta" className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-green-600 via-emerald-600 to-teal-700 px-6 py-16 sm:px-16 sm:py-20 text-center">
            {/* Decorative elements */}
            <div className="absolute top-4 right-8 opacity-10 text-[120px] select-none pointer-events-none">
              ☪
            </div>
            <div className="absolute bottom-4 left-8 opacity-10 text-[80px] select-none pointer-events-none">
              🕌
            </div>

            <h2 className="relative text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
              Siap Modernkan Lembaga Anda?
            </h2>
            <p className="relative text-lg text-green-100 mb-10 max-w-xl mx-auto">
              Bergabung dengan ratusan lembaga pendidikan Islam yang sudah merasakan
              kemudahan administrasi digital.
            </p>

            <form
              className="relative mx-auto flex max-w-md flex-col sm:flex-row gap-3"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                placeholder="Email Anda"
                className="flex-1 rounded-lg border-0 bg-white/10 backdrop-blur-sm px-5 py-3.5 text-white placeholder-green-200 outline-none ring-1 ring-inset ring-white/20 focus:ring-2 focus:ring-white/50 text-sm"
              />
              <button
                type="submit"
                className="rounded-lg bg-white px-6 py-3.5 text-sm font-semibold text-green-700 shadow-sm hover:bg-green-50 transition-colors"
              >
                Daftar Sekarang
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer className="border-t border-zinc-100 bg-zinc-50 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {/* Brand */}
            <div>
              <a href="#" className="flex items-center gap-2 mb-4">
                <span className="text-xl">☪</span>
                <span className="text-lg font-bold text-green-600">
                  Qalam<span className="text-zinc-900">.id</span>
                </span>
              </a>
              <p className="text-sm text-zinc-600 leading-relaxed">
                Platform administrasi digital untuk lembaga pendidikan Islam di Indonesia.
              </p>
            </div>

            {/* Produk */}
            <div>
              <h4 className="text-sm font-semibold text-zinc-900 mb-4">Produk</h4>
              <ul className="space-y-2.5">
                <li>
                  <a href="#fitur" className="text-sm text-zinc-600 hover:text-green-600 transition-colors">
                    Fitur
                  </a>
                </li>
                <li>
                  <a href="#harga" className="text-sm text-zinc-600 hover:text-green-600 transition-colors">
                    Harga
                  </a>
                </li>
                <li>
                  <a href="#" className="text-sm text-zinc-600 hover:text-green-600 transition-colors">
                    Changelog
                  </a>
                </li>
                <li>
                  <a href="#" className="text-sm text-zinc-600 hover:text-green-600 transition-colors">
                    Roadmap
                  </a>
                </li>
              </ul>
            </div>

            {/* Perusahaan */}
            <div>
              <h4 className="text-sm font-semibold text-zinc-900 mb-4">Perusahaan</h4>
              <ul className="space-y-2.5">
                <li>
                  <a href="#" className="text-sm text-zinc-600 hover:text-green-600 transition-colors">
                    Tentang Kami
                  </a>
                </li>
                <li>
                  <a href="#" className="text-sm text-zinc-600 hover:text-green-600 transition-colors">
                    Karir
                  </a>
                </li>
                <li>
                  <a href="#" className="text-sm text-zinc-600 hover:text-green-600 transition-colors">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="text-sm text-zinc-600 hover:text-green-600 transition-colors">
                    Kontak
                  </a>
                </li>
              </ul>
            </div>

            {/* Bantuan */}
            <div>
              <h4 className="text-sm font-semibold text-zinc-900 mb-4">Bantuan</h4>
              <ul className="space-y-2.5">
                <li>
                  <a href="#faq" className="text-sm text-zinc-600 hover:text-green-600 transition-colors">
                    FAQ
                  </a>
                </li>
                <li>
                  <a href="#" className="text-sm text-zinc-600 hover:text-green-600 transition-colors">
                    Dokumentasi
                  </a>
                </li>
                <li>
                  <a href="#" className="text-sm text-zinc-600 hover:text-green-600 transition-colors">
                    Kebijakan Privasi
                  </a>
                </li>
                <li>
                  <a href="#" className="text-sm text-zinc-600 hover:text-green-600 transition-colors">
                    Syarat & Ketentuan
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-zinc-200 pt-8">
            <p className="text-sm text-zinc-500">© 2026 Qalam.id. Hak cipta dilindungi.</p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-zinc-400 hover:text-green-600 transition-colors text-lg" aria-label="Twitter">
                𝕏
              </a>
              <a href="#" className="text-zinc-400 hover:text-green-600 transition-colors text-lg" aria-label="Instagram">
                📷
              </a>
              <a href="#" className="text-zinc-400 hover:text-green-600 transition-colors text-lg" aria-label="YouTube">
                ▶
              </a>
              <a href="#" className="text-zinc-400 hover:text-green-600 transition-colors text-lg" aria-label="LinkedIn">
                in
              </a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
