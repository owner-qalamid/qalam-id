import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Badge } from '@qalam/ui';
import { ArrowLeft, Calendar, ImageIcon } from 'lucide-react';
import { formatDate } from '@qalam/utils';

const DUMMY_BERITA = [
  {
    id: 1,
    judul: 'Qalam.id Resmi Meluncurkan Fitur Baru untuk Manajemen Santri',
    excerpt:
      'Platform pendidikan multi-tenant Qalam.id menghadirkan fitur terbaru yang memudahkan pengelolaan data santri secara digital dan terintegrasi.',
    tanggal: '2026-06-05',
    kategori: 'Pengumuman',
    konten: `
      <p>Qalam.id, platform pendidikan multi-tenant terkemuka di Indonesia, hari ini resmi meluncurkan fitur terbaru yang dirancang khusus untuk memudahkan pengelolaan data santri di lembaga pendidikan Islam.</p>
      <p>Fitur ini memungkinkan setiap lembaga untuk mencatat, memantau, dan mengevaluasi perkembangan santri secara real-time. Dengan antarmuka yang intuitif, para pengajar dan admin dapat dengan mudah mengakses data akademik, hafalan, dan pelanggaran santri dalam satu dashboard terpadu.</p>
      <p>"Ini adalah langkah besar dalam digitalisasi pendidikan Islam di Indonesia. Kami berharap fitur ini dapat membantu pengelola pondok pesantren dan madrasah dalam meningkatkan kualitas layanan pendidikan mereka," ujar CEO Qalam.id dalam konferensi pers virtual.</p>
      <p>Fitur manajemen santri ini sudah dapat diakses oleh seluruh lembaga mitra Qalam.id mulai pekan ini. Pengembangan selanjutnya akan mencakup integrasi dengan sistem pembayaran SPP dan pelaporan ke wali santri.</p>
    `,
  },
  {
    id: 2,
    judul: 'Workshop Digitalisasi Pondok Pesantren Dihadiri 200+ Peserta',
    excerpt:
      'Acara workshop digitalisasi pondok pesantren yang digelar Qalam.id bersama Kementerian Agama berlangsung sukses dengan antusiasme tinggi.',
    tanggal: '2026-05-28',
    kategori: 'Acara',
    konten: `
      <p>Workshop nasional bertajuk "Digitalisasi Pondok Pesantren Menuju Santri Hebat" yang diselenggarakan oleh Qalam.id bekerja sama dengan Kementerian Agama RI telah sukses digelar pada Sabtu lalu.</p>
      <p>Acara yang berlangsung di Auditorium KH. Wahid Hasyim ini dihadiri oleh lebih dari 200 peserta yang terdiri dari pengasuh pondok pesantren, kepala madrasah, dan tenaga pendidik dari berbagai daerah di Indonesia.</p>
      <p>Materi workshop mencakup pengenalan platform Qalam.id, praktik langsung penggunaan fitur manajemen santri, rapor digital, serta sistem penilaian berbasis kompetensi. Para peserta juga mendapatkan kesempatan untuk berdiskusi dan berbagi pengalaman seputar tantangan digitalisasi di lembaga masing-masing.</p>
      <p>Workshop ini menjadi agenda rutin Qalam.id dalam upaya mempercepat adopsi teknologi di lingkungan pendidikan Islam.</p>
    `,
  },
  {
    id: 3,
    judul: 'Kemitraan Baru: 15 Madrasah Bergabung dengan Qalam.id',
    excerpt:
      'Sebanyak 15 madrasah dari berbagai daerah resmi bergabung dengan platform Qalam.id untuk mendukung proses belajar mengajar berbasis digital.',
    tanggal: '2026-05-20',
    kategori: 'Kemitraan',
    konten: `
      <p>Qalam.id dengan bangga mengumumkan bahwa sebanyak 15 madrasah dari berbagai provinsi di Indonesia telah resmi bergabung sebagai mitra platform pendidikan digital ini.</p>
      <p>Madrasah-madrasah tersebut tersebar di wilayah Jawa Barat, Jawa Tengah, Jawa Timur, Banten, Lampung, dan Kalimantan Selatan. Dengan bergabungnya mereka, total jumlah lembaga mitra Qalam.id kini mencapai lebih dari 200 pondok pesantren dan madrasah di seluruh Indonesia.</p>
      <p>"Kami sangat antusias menyambut mitra-mitra baru ini. Setiap lembaga membawa keunikan dan kebutuhan yang berbeda, dan kami siap mendukung mereka dengan solusi digital yang tepat," ungkap Direktur Kemitraan Qalam.id.</p>
      <p>Proses on-boarding dan pelatihan bagi madrasah-madrasah baru ini akan dilaksanakan secara bertahap selama bulan depan.</p>
    `,
  },
  {
    id: 4,
    judul: 'Tips Memilih Platform Pendidikan Digital untuk Lembaga Islam',
    excerpt:
      'Artikel ini membahas kriteria penting dalam memilih platform pendidikan digital yang sesuai dengan kebutuhan lembaga pendidikan Islam.',
    tanggal: '2026-05-12',
    kategori: 'Edukasi',
    konten: `
      <p>Di era digital, memilih platform pendidikan yang tepat menjadi keputusan krusial bagi lembaga pendidikan Islam. Berikut adalah beberapa tips yang dapat membantu Anda dalam memilih platform yang sesuai.</p>
      <p><strong>1. Sesuaikan dengan Kebutuhan Lembaga</strong><br/>Setiap lembaga memiliki kebutuhan yang berbeda. Pastikan platform yang dipilih memiliki fitur yang relevan seperti manajemen santri, rapor digital, dan pelacakan hafalan.</p>
      <p><strong>2. Kemudahan Penggunaan</strong><br/>Platform harus mudah digunakan oleh semua kalangan, baik pengajar yang melek teknologi maupun yang masih belajar. Antarmuka yang intuitif akan mempercepat adopsi di lingkungan lembaga.</p>
      <p><strong>3. Dukungan Teknis</strong><br/>Pilih platform yang menyediakan dukungan teknis yang responsif. Tim support yang siap membantu akan sangat berharga saat menghadapi kendala teknis.</p>
      <p><strong>4. Keamanan Data</strong><br/>Pastikan platform memiliki sistem keamanan yang baik untuk melindungi data santri dan lembaga. Sertifikasi dan enkripsi data menjadi indikator penting.</p>
      <p>Qalam.id hadir sebagai solusi lengkap yang memenuhi semua kriteria di atas. Daftarkan lembaga Anda sekarang dan rasakan kemudahan pengelolaan pendidikan berbasis digital.</p>
    `,
  },
  {
    id: 5,
    judul: 'Sukses! Rapor Digital Qalam.id Digunakan 5.000+ Santri',
    excerpt:
      'Fitur rapor digital Qalam.id mencapai tonggak baru dengan lebih dari 5.000 santri telah menggunakan layanan ini di semester ganjil.',
    tanggal: '2026-05-05',
    kategori: 'Pengumuman',
    konten: `
      <p>Pencapaian membanggakan datang dari Qalam.id. Fitur rapor digital yang diluncurkan pada awal tahun ajaran kini telah digunakan oleh lebih dari 5.000 santri di seluruh Indonesia.</p>
      <p>Rapor digital Qalam.id memungkinkan wali santri untuk melihat perkembangan akademik dan non-akademik anak mereka secara real-time melalui aplikasi. Fitur ini juga dilengkapi dengan grafik perkembangan yang memudahkan pemantauan.</p>
      <p>"Kami sangat bersyukur dengan sambutan positif dari lembaga mitra dan wali santri. Ini menjadi motivasi bagi kami untuk terus berinovasi dan menghadirkan fitur-fitur yang bermanfaat," kata Product Manager Qalam.id.</p>
      <p>Ke depannya, Qalam.id akan mengembangkan fitur rapor digital ini dengan menambahkan aspek penilaian tahfidz dan ekstrakurikuler yang lebih detail.</p>
    `,
  },
  {
    id: 6,
    judul: 'Kolaborasi Qalam.id dengan Lembaga Tahfidz Al-Qur\'an Nasional',
    excerpt:
      'Qalam.id menjalin kerja sama strategis dengan lembaga tahfidz nasional untuk menyediakan kurikulum dan pelacakan hafalan terintegrasi.',
    tanggal: '2026-04-28',
    kategori: 'Kemitraan',
    konten: `
      <p>Qalam.id mengumumkan kerja sama strategis dengan Lembaga Tahfidz Al-Qur'an Nasional (LTN) untuk menghadirkan kurikulum tahfidz terstandarisasi dan sistem pelacakan hafalan yang terintegrasi dalam platform.</p>
      <p>Melalui kolaborasi ini, lembaga mitra Qalam.id akan mendapatkan akses ke kurikulum tahfidz yang telah disusun oleh para ahli, metode pembelajaran yang efektif, serta fitur pelacakan hafalan harian santri yang terintegrasi dengan rapor digital.</p>
      <p>"Kami percaya bahwa kolaborasi ini akan memperkuat ekosistem pendidikan tahfidz di Indonesia. Dengan teknologi, proses pembelajaran dan pelacakan hafalan Al-Qur'an dapat dilakukan dengan lebih sistematis dan transparan," ungkap perwakilan LTN.</p>
      <p>Implementasi awal akan dilakukan di 20 lembaga mitra terpilih sebelum diperluas ke seluruh jaringan Qalam.id.</p>
    `,
  },
];

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const berita = DUMMY_BERITA.find((b) => b.id === Number(id));
  if (!berita) return { title: 'Berita Tidak Ditemukan — Qalam.id' };

  return {
    title: `${berita.judul} — Qalam.id`,
    description: berita.excerpt,
  };
}

export default async function DetailBeritaPage({ params }: Props) {
  const { id } = await params;
  const berita = DUMMY_BERITA.find((b) => b.id === Number(id));

  if (!berita) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-gray-50">
      <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Link
          href="/berita"
          className="mb-8 inline-flex items-center gap-1.5 text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Kembali ke Berita
        </Link>

        {/* Header */}
        <header className="mb-8">
          <Badge variant="secondary" className="mb-3">
            {berita.kategori}
          </Badge>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
            {berita.judul}
          </h1>
          <div className="mt-3 flex items-center gap-1.5 text-sm text-gray-500">
            <Calendar className="h-4 w-4" />
            <time dateTime={berita.tanggal}>{formatDate(berita.tanggal)}</time>
          </div>
        </header>

        {/* Image Placeholder */}
        <div className="mb-8 flex aspect-[16/9] items-center justify-center rounded-xl bg-gray-200">
          <ImageIcon className="h-16 w-16 text-gray-400" />
          <span className="sr-only">Ilustrasi: {berita.judul}</span>
        </div>

        {/* Content */}
        <div
          className="prose prose-gray max-w-none prose-headings:font-semibold prose-p:leading-relaxed prose-p:text-gray-700"
          dangerouslySetInnerHTML={{ __html: berita.konten }}
        />

        {/* Footer Back */}
        <div className="mt-12 border-t border-gray-200 pt-8">
          <Link
            href="/berita"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Lihat Berita Lainnya
          </Link>
        </div>
      </article>
    </main>
  );
}
