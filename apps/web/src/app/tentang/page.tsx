import type { Metadata } from 'next';
import {
  Building,
  GraduationCap,
  BookOpen,
  Users,
  Shield,
  Library,
  Monitor,
  Dumbbell,
  ChevronRight,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Tentang',
  description:
    'Kenali lebih dekat Qalam.id — sejarah, visi, misi, struktur organisasi, dan fasilitas lembaga pendidikan Islam terpercaya.',
  openGraph: {
    title: 'Tentang | Qalam.id',
    description:
      'Kenali lebih dekat Qalam.id — sejarah, visi, misi, struktur organisasi, dan fasilitas.',
  },
};

/* ── Dummy Data ── */
const STRUKTUR = [
  { nama: 'Dr. Ahmad Fauzi, M.Pd.', jabatan: 'Kepala Lembaga', icon: Shield },
  { nama: 'Hj. Siti Nurhaliza, S.Ag.', jabatan: 'Wakil Kepala Bidang Akademik', icon: BookOpen },
  { nama: 'Ust. Muhammad Rizky, Lc.', jabatan: 'Koordinator Tahfidz', icon: GraduationCap },
  { nama: 'H. Abdurrahman, S.Pd.I.', jabatan: 'Kepala Tata Usaha', icon: Building },
  { nama: 'Ibu Rina Mariana, S.Psi.', jabatan: 'Guru Bimbingan Konseling', icon: Users },
  { nama: 'Ust. Haikal Hasan, S.Pd.', jabatan: 'Koordinator Ekstrakurikuler', icon: Shield },
];

const FASILITAS = [
  { icon: Library, label: 'Perpustakaan Digital' },
  { icon: Monitor, label: 'Lab Komputer' },
  { icon: BookOpen, label: 'Ruang Kelas Interaktif' },
  { icon: Dumbbell, label: 'Lapangan & Sport Center' },
  { icon: Shield, label: 'Masjid & Musholla' },
  { icon: GraduationCap, label: 'Aula Serbaguna' },
];

export default function TentangPage() {
  return (
    <>
      {/* ══════ HERO PAGE ══════ */}
      <section className="bg-gradient-to-br from-qalam-50 to-white py-16 sm:py-24">
        <div className="container-qalam">
          <h1 className="text-4xl font-bold text-qalam-900 sm:text-5xl">Tentang Qalam.id</h1>
          <p className="mt-4 max-w-2xl text-lg text-gray-600">
            Mengenal lebih dekat perjalanan, visi, dan semangat kami dalam mencerdaskan
            generasi bangsa dengan nilai-nilai Islam.
          </p>
        </div>
      </section>

      {/* ══════ SEJARAH ══════ */}
      <section className="container-qalam py-16">
        <div className="mx-auto max-w-4xl">
          <h2 className="section-title">Sejarah Lembaga</h2>
          <div className="mt-8 space-y-4 text-gray-600 leading-relaxed">
            <p>
              Qalam.id didirikan pada tahun 2010 oleh sekelompok alumni pesantren dan akademisi
              yang memiliki keprihatinan terhadap kualitas pendidikan Islam di Indonesia. Berawal
              dari sebuah majelis ilmu kecil di sebuah masjid daerah Jakarta Timur, Qalam.id
              berkembang menjadi lembaga pendidikan formal yang terakreditasi.
            </p>
            <p>
              Pada tahun 2015, Qalam.id resmi membuka program pendidikan reguler dengan konsep
              &ldquo;Sekolah Qur&rsquo;ani&rdquo; — memadukan kurikulum nasional dengan hafalan
              Al-Qur&rsquo;an. Dalam waktu singkat, jumlah pendaftar melonjak drastis, menandakan
              tingginya kebutuhan masyarakat akan pendidikan Islam berkualitas.
            </p>
            <p>
              Kini, Qalam.id telah memiliki lebih dari 1.200 siswa aktif, 85 tenaga pengajar
              profesional, dan tiga program unggulan yang terintegrasi. Dengan tagline
              &ldquo;Ilmu, Iman, Akhlak&rdquo;, kami terus berinovasi untuk mencetak generasi
              penerus bangsa yang berdaya saing global.
            </p>
          </div>
        </div>
      </section>

      {/* ══════ VISI & MISI FULL ══════ */}
      <section className="bg-qalam-50 py-16">
        <div className="container-qalam">
          <div className="mx-auto max-w-4xl">
            <h2 className="section-title text-center">Visi &amp; Misi</h2>
            <p className="section-subtitle mx-auto mt-4 text-center">
              Landasan utama Qalam.id dalam setiap langkah pendidikan
            </p>

            {/* Visi */}
            <div className="mt-10 rounded-2xl border border-qalam-200 bg-white p-8 shadow-sm">
              <h3 className="flex items-center gap-3 text-xl font-bold text-qalam-800">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-qalam-600 text-white text-sm">
                  V
                </span>
                Visi
              </h3>
              <p className="mt-4 text-gray-600 leading-relaxed">
                Menjadi lembaga pendidikan Islam terdepan yang melahirkan generasi unggul,
                berkarakter Qur&rsquo;ani, dan mampu bersaing secara global tanpa kehilangan
                identitas keislaman.
              </p>
            </div>

            {/* Misi */}
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {[
                'Menyelenggarakan pendidikan berkualitas berbasis Al-Qur\'an dan Sunnah.',
                'Mengembangkan potensi akademik, spiritual, dan sosial siswa secara seimbang.',
                'Menghadirkan tenaga pendidik profesional yang berdedikasi tinggi.',
                'Membangun lingkungan belajar yang Islami, aman, dan inspiratif.',
                'Menjalin kemitraan strategis dengan orang tua, alumni, dan masyarakat.',
                'Memanfaatkan teknologi digital untuk meningkatkan mutu pembelajaran.',
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex gap-3 rounded-xl border border-qalam-200 bg-white p-4 shadow-sm"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-qalam-600 text-white text-xs font-bold">
                    {i + 1}
                  </span>
                  <p className="text-sm text-gray-600">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════ STRUKTUR ORGANISASI ══════ */}
      <section className="container-qalam py-16">
        <h2 className="section-title text-center">Struktur Organisasi</h2>
        <p className="section-subtitle mx-auto mt-4 text-center">
          Tim penggerak di balik setiap program Qalam.id
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {STRUKTUR.map((orang) => (
            <div
              key={orang.nama}
              className="group rounded-xl border border-qalam-100 bg-white p-6 text-center shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-qalam-100 text-qalam-600 transition-colors group-hover:bg-qalam-600 group-hover:text-white">
                <orang.icon className="h-8 w-8" />
              </div>
              <h3 className="mt-4 font-semibold text-qalam-800">{orang.nama}</h3>
              <p className="mt-1 text-sm text-gray-500">{orang.jabatan}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ══════ FASILITAS ══════ */}
      <section className="bg-qalam-50 py-16">
        <div className="container-qalam">
          <h2 className="section-title text-center">Fasilitas</h2>
          <p className="section-subtitle mx-auto mt-4 text-center">
            Sarana dan prasarana pendukung pembelajaran terbaik
          </p>

          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {FASILITAS.map((item) => (
              <div
                key={item.label}
                className="flex flex-col items-center gap-3 rounded-xl border border-qalam-200 bg-white p-6 text-center shadow-sm transition hover:border-qalam-400 hover:shadow-md"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-qalam-100 text-qalam-600">
                  <item.icon className="h-6 w-6" />
                </div>
                <span className="text-sm font-medium text-gray-700">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
