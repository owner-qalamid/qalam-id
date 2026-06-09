import Link from 'next/link';
import { BookOpen, GraduationCap, Heart, Mail, MapPin, Phone } from 'lucide-react';
import { APP_NAME } from '@qalam/utils';

const FOOTER_LINKS = [
  {
    title: 'Program',
    links: [
      { href: '/program', label: 'Akademik' },
      { href: '/program', label: 'Tahfidz' },
      { href: '/program', label: 'Ekstrakurikuler' },
    ],
  },
  {
    title: 'Informasi',
    links: [
      { href: '/tentang', label: 'Tentang Kami' },
      { href: '#', label: 'Berita' },
      { href: '#', label: 'Galeri' },
      { href: '#', label: 'Kontak' },
    ],
  },
  {
    title: 'Lainnya',
    links: [
      { href: '#', label: 'Pendaftaran' },
      { href: '#', label: 'FAQ' },
      { href: '#', label: 'Kebijakan Privasi' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-qalam-100 bg-qalam-950 text-qalam-200">
      <div className="container-qalam py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-qalam-500 text-white text-sm font-bold">
                Q
              </div>
              <span className="text-xl font-bold text-white">
                Qalam<span className="text-qalam-400">.id</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-qalam-300">
              Lembaga pendidikan Islam yang berkomitmen mencetak generasi berilmu, beriman, dan berakhlak mulia.
            </p>
            <div className="flex gap-3">
              <Link href="#" className="rounded-full bg-qalam-800 p-2 text-qalam-300 transition-colors hover:bg-qalam-700 hover:text-white">
                <BookOpen className="h-4 w-4" />
              </Link>
              <Link href="#" className="rounded-full bg-qalam-800 p-2 text-qalam-300 transition-colors hover:bg-qalam-700 hover:text-white">
                <Heart className="h-4 w-4" />
              </Link>
              <Link href="#" className="rounded-full bg-qalam-800 p-2 text-qalam-300 transition-colors hover:bg-qalam-700 hover:text-white">
                <GraduationCap className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Link Groups */}
          {FOOTER_LINKS.map((group) => (
            <div key={group.title}>
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
                {group.title}
              </h3>
              <ul className="space-y-3">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-qalam-300 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact Bar */}
        <div className="mt-8 flex flex-col gap-4 border-t border-qalam-800 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-4 text-sm text-qalam-400">
            <span className="flex items-center gap-1">
              <MapPin className="h-4 w-4" /> Jl. Pendidikan No. 123, Jakarta
            </span>
            <span className="flex items-center gap-1">
              <Phone className="h-4 w-4" /> (021) 1234-5678
            </span>
            <span className="flex items-center gap-1">
              <Mail className="h-4 w-4" /> info@qalam.id
            </span>
          </div>
          <p className="text-sm text-qalam-500">
            &copy; {new Date().getFullYear()} Qalam.id. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
