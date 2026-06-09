'use client';

import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@qalam/ui';

const NAV_LINKS = [
  { href: '/', label: 'Beranda' },
  { href: '/program', label: 'Program' },
  { href: '/tentang', label: 'Tentang' },
  { href: '#', label: 'Galeri' },
  { href: '#', label: 'Kontak' },
  { href: '#', label: 'Berita' },
  { href: '#', label: 'Pendaftaran' },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-qalam-100 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="container-qalam flex h-16 items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-qalam-600 text-white text-sm font-bold">
            Q
          </div>
          <span className="text-xl font-bold text-qalam-800">
            Qalam<span className="text-qalam-500">.id</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className={cn(
                'rounded-md px-3 py-2 text-sm font-medium transition-colors',
                'text-gray-600 hover:bg-qalam-50 hover:text-qalam-700',
              )}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="#"
            className="ml-4 rounded-lg bg-qalam-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-qalam-700"
          >
            Daftar Sekarang
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          className="inline-flex items-center justify-center rounded-md p-2 text-gray-600 hover:bg-qalam-50 hover:text-qalam-700 md:hidden"
          aria-label={open ? 'Tutup menu' : 'Buka menu'}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Nav */}
      {open && (
        <div className="border-t border-qalam-100 bg-white md:hidden">
          <div className="container-qalam space-y-1 pb-4 pt-2">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                className="block rounded-md px-3 py-2 text-sm font-medium text-gray-600 hover:bg-qalam-50 hover:text-qalam-700"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="#"
              onClick={() => setOpen(false)}
              className="mt-3 block rounded-lg bg-qalam-600 px-4 py-2 text-center text-sm font-semibold text-white shadow-sm transition-colors hover:bg-qalam-700"
            >
              Daftar Sekarang
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
