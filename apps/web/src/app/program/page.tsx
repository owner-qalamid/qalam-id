import type { Metadata } from 'next';
import {
  BookOpen,
  Quote,
  Award,
  Globe,
  BarChart3,
  Languages,
  Music,
  Palette,
  Library,
  Mic,
  ChevronDown,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Program',
  description:
    'Jelajahi program unggulan Qalam.id — Akademik, Tahfidz, dan Ekstrakurikuler. Temukan program yang sesuai dengan minat dan bakat putra-putri Anda.',
  openGraph: {
    title: 'Program | Qalam.id',
    description:
      'Jelajahi program unggulan Qalam.id — Akademik, Tahfidz, dan Ekstrakurikuler.',
  },
};

/* ── Dummy Data ── */
interface ProgramDetail {
  icon: typeof BookOpen;
  nama: string;
  deskripsi: string;
  detail: string[];
  durasi: string;
  target: string;
}

const KATEGORI: { label: string; programs: ProgramDetail[] }[] = [
  {
    label: 'Akademik',
    programs: [
      {
        icon: BookOpen,
        nama: 'Program Reguler',
        deskripsi: 'Kurikulum nasional terpadu dengan pendidikan agama Islam.',
        detail: [
          'Kurikulum Merdeka berstandar nasional',
          'Mata pelajaran agama: Al-Qur\'an, Hadits, Fiqih, Akidah Akhlak',
          'Bahasa Arab sebagai bahasa pengantar harian',
          'Kelas kecil: maksimal 24 siswa per kelas',
          'Bimbingan belajar intensif',
        ],
        durasi: '6 tahun (SD-SMP)',
        target: 'Usia 6–15 tahun',
      },
      {
        icon: BarChart3,
        nama: 'Program Intensif',
        deskripsi: 'Kelas akselerasi dengan pendalaman sains dan matematika.',
        detail: [
          'Kurikulum plus — sains & matematika bilingual',
          'Lab sains dan komputer modern',
          'Program olimpiade sains',
          'Karya ilmiah remaja',
          'Kerja sama dengan universitas',
        ],
        durasi: '3 tahun (SMP)',
        target: 'Siswa berprestasi',
      },
      {
        icon: Globe,
        nama: 'Program Internasional',
        deskripsi: 'Cambridge curriculum dengan penguatan nilai-nilai Islam.',
        detail: [
          'Cambridge IGCSE untuk mata pelajaran inti',
          'Bahasa Inggris aktif (English Day)',
          'Pertukaran pelajar',
          'Persiapan TOEFL/IELTS',
          'Sertifikasi internasional',
        ],
        durasi: '3–6 tahun',
        target: 'Siswa kelas unggulan',
      },
    ],
  },
  {
    label: 'Tahfidz',
    programs: [
      {
        icon: Quote,
        nama: 'Tahfidz Reguler',
        deskripsi: 'Hafalan Al-Qur\'an 5 juz per tahun dengan metode mutqin.',
        detail: [
          'Target 5 juz per tahun (30 juz dalam 6 tahun)',
          'Metode Mutqin: talaqqi, tikrar, tasmi\'',
          'Syahadah per juz dan wisuda tahfidz',
          'Pembimbing hafiz bersanad',
          'Program muroja\'ah harian',
        ],
        durasi: '6 tahun',
        target: 'Semua siswa',
      },
      {
        icon: Mic,
        nama: 'Tahfidz Intensif',
        deskripsi: 'Program akselerasi hafalan penuh 30 juz dalam 3 tahun.',
        detail: [
          'Target 10 juz per tahun',
          'Full day tahfidz (5 jam/hari)',
          'Syahadah internasional',
          'Persiapan qari\' cilik',
          'Asrama khusus tahfidz',
        ],
        durasi: '3 tahun',
        target: 'Siswa dengan izin khusus',
      },
      {
        icon: Award,
        nama: 'Tilawah & Qira\'at',
        deskripsi: 'Pendalaman bacaan Al-Qur\'an dengan 7 qira\'at mutawatir.',
        detail: [
          'Belajar 7 qira\'at sab\'ah',
          'Tajwid dan makharijul huruf intensif',
          'Persiapan MTQ',
          'Sertifikasi sanad qira\'at',
          'Praktek imam dan bilal',
        ],
        durasi: '2–4 tahun',
        target: 'Minimal hafal 5 juz',
      },
    ],
  },
  {
    label: 'Ekstrakurikuler',
    programs: [
      {
        icon: Music,
        nama: 'Seni Islami',
        deskripsi: 'Hadroh, marawis, nasyid, dan kaligrafi.',
        detail: [
          'Hadroh dan marawis modern',
          'Kaligrafi Arab (khat)',
          'Nasyid akapela',
          'Lomba seni Islami',
          'Pentas seni tahunan',
        ],
        durasi: '1 tahun (setiap semester)',
        target: 'Semua jenjang',
      },
      {
        icon: Languages,
        nama: 'Bahasa Arab & Inggris',
        deskripsi: 'English & Arabic club untuk kecakapan bahasa asing.',
        detail: [
          'Arabic & English conversation',
          'Debat bahasa Arab dan Inggris',
          'Muhadharah dan public speaking',
          'Menulis kreatif bilingual',
          'Persiapan TOAFL & TOEFL',
        ],
        durasi: '1 tahun',
        target: 'Kelas 4–9',
      },
      {
        icon: Palette,
        nama: 'Sains & Teknologi',
        deskripsi: 'Robotic club, coding, dan sains eksperimen.',
        detail: [
          'Robotik dan IoT dasar',
          'Coding dengan Scratch & Python',
          'Eksperimen sains interaktif',
          'Proyek inovasi teknologi',
          'Lomba sains dan robotik',
        ],
        durasi: '1 tahun',
        target: 'Kelas 5–9',
      },
      {
        icon: Library,
        nama: 'Literasi & Kepramukaan',
        deskripsi: 'Pramuka, jurnalistik, dan klub literasi.',
        detail: [
          'Pramuka penggalang dan penegak',
          'Jurnalistik dan majalah dinding',
          'Klub baca dan resensi buku',
          'Karya tulis ilmiah',
          'Duta literasi sekolah',
        ],
        durasi: '1 tahun',
        target: 'Semua jenjang',
      },
    ],
  },
];

function ProgramCard({ program }: { program: ProgramDetail }) {
  return (
    <details className="group rounded-xl border border-qalam-100 bg-white shadow-sm transition hover:shadow-md">
      <summary className="flex cursor-pointer list-none items-center gap-4 p-5 [&::-webkit-details-marker]:hidden">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-qalam-100 text-qalam-600">
          <program.icon className="h-6 w-6" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-semibold text-qalam-800">{program.nama}</h3>
          <p className="mt-1 text-sm text-gray-500">{program.deskripsi}</p>
        </div>
        <ChevronDown className="h-5 w-5 shrink-0 text-qalam-400 transition-transform group-open:rotate-180" />
      </summary>
      <div className="border-t border-qalam-100 px-5 pb-5 pt-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-qalam-600">
              Detail Program
            </h4>
            <ul className="mt-2 space-y-2">
              {program.detail.map((d, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-qalam-400" />
                  {d}
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-3 rounded-lg bg-qalam-50 p-4">
            <div>
              <span className="text-xs font-semibold text-qalam-600">Durasi</span>
              <p className="text-sm font-medium text-qalam-800">{program.durasi}</p>
            </div>
            <div>
              <span className="text-xs font-semibold text-qalam-600">Target</span>
              <p className="text-sm font-medium text-qalam-800">{program.target}</p>
            </div>
          </div>
        </div>
      </div>
    </details>
  );
}

export default function ProgramPage() {
  return (
    <>
      {/* ══════ HERO PAGE ══════ */}
      <section className="bg-gradient-to-br from-qalam-50 to-white py-16 sm:py-24">
        <div className="container-qalam">
          <h1 className="text-4xl font-bold text-qalam-900 sm:text-5xl">Program Qalam.id</h1>
          <p className="mt-4 max-w-2xl text-lg text-gray-600">
            Temukan program pendidikan yang sesuai dengan minat, bakat, dan potensi putra-putri
            Anda. Dari akademik hingga tahfidz dan ekstrakurikuler.
          </p>
        </div>
      </section>

      {/* ══════ PROGRAM PER KATEGORI ══════ */}
      <section className="container-qalam py-16">
        {KATEGORI.map((kategori) => (
          <div key={kategori.label} className="mb-16 last:mb-0">
            <h2 className="text-2xl font-bold text-qalam-800 sm:text-3xl">
              {kategori.label}
            </h2>
            <p className="mt-2 text-gray-500">
              {kategori.label === 'Akademik'
                ? 'Program pendidikan formal dengan kurikulum terpadu'
                : kategori.label === 'Tahfidz'
                  ? 'Program hafalan dan pendalaman Al-Qur\'an'
                  : 'Program pengembangan bakat dan minat di luar akademik'}
            </p>
            <div className="mt-6 space-y-4">
              {kategori.programs.map((program) => (
                <ProgramCard key={program.nama} program={program} />
              ))}
            </div>
          </div>
        ))}
      </section>

      {/* ══════ CTA ══════ */}
      <section className="bg-qalam-50 py-16">
        <div className="container-qalam text-center">
          <h2 className="text-3xl font-bold text-qalam-800">
            Butuh Bantuan Memilih Program?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-gray-600">
            Tim kami siap membantu Anda menentukan program terbaik sesuai usia, minat, dan
            bakat putra-putri Anda.
          </p>
          <a
            href="#"
            className="mt-8 inline-flex items-center gap-2 rounded-lg bg-qalam-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-qalam-700"
          >
            Konsultasi Gratis
          </a>
        </div>
      </section>
    </>
  );
}
