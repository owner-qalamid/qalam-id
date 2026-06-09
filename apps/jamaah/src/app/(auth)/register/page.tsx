'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useAuth } from '@/lib/auth-context';
import { Button, Input } from '@qalam/ui';

export default function RegisterPage() {
  const { register, loading: authLoading } = useAuth();
  const [nama, setNama] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [konfirmasiPassword, setKonfirmasiPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (password !== konfirmasiPassword) {
      setError('Kata sandi tidak cocok');
      return;
    }
    if (password.length < 6) {
      setError('Kata sandi minimal 6 karakter');
      return;
    }

    setSubmitting(true);
    const result = await register(email, password, nama);
    if (result.error) {
      setError(result.error);
      setSubmitting(false);
    }
  };

  const isLoading = submitting || authLoading;

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-teal-50 to-white px-4">
      <div className="w-full max-w-sm">
        {/* Brand */}
        <div className="mb-8 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-600 text-2xl font-bold text-white shadow-lg">
            Q
          </div>
          <h1 className="mt-4 text-2xl font-bold text-gray-900">
            Daftar Akun
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Buat akun orang tua untuk memantau perkembangan anak
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </div>
          )}

          <Input
            label="Nama Lengkap"
            type="text"
            placeholder="Nama Anda"
            value={nama}
            onChange={(e) => setNama(e.target.value)}
            required
            disabled={isLoading}
          />

          <Input
            label="Email"
            type="email"
            placeholder="nama@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            disabled={isLoading}
          />

          <Input
            label="Nomor WhatsApp"
            type="tel"
            placeholder="08xxxxxxxxxx"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            disabled={isLoading}
          />

          <Input
            label="Kata Sandi"
            type="password"
            placeholder="Minimal 6 karakter"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            disabled={isLoading}
          />

          <Input
            label="Konfirmasi Kata Sandi"
            type="password"
            placeholder="Ketik ulang kata sandi"
            value={konfirmasiPassword}
            onChange={(e) => setKonfirmasiPassword(e.target.value)}
            required
            disabled={isLoading}
          />

          <Button type="submit" className="w-full" disabled={isLoading}>
            {submitting ? 'Memproses...' : 'Daftar'}
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-500">
          Sudah punya akun?{' '}
          <Link
            href="/login"
            className="font-medium text-teal-600 hover:text-teal-500"
          >
            Masuk
          </Link>
        </p>
      </div>
    </div>
  );
}
