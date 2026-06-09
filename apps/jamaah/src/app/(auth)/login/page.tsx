'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import { Button } from '@qalam/ui';
import { Input } from '@qalam/ui';
import { APP_NAME } from '@qalam/utils';

export default function LoginPage() {
  const { login, loading: authLoading } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    const result = await login(email, password);
    if (result.error) {
      setError(result.error);
      setSubmitting(false);
    }
  };

  const isLoading = submitting || authLoading;

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-teal-50 to-white px-4">
      <div className="w-full max-w-sm">
        {/* Logo / Brand */}
        <div className="mb-8 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-600 text-2xl font-bold text-white shadow-lg">
            Q
          </div>
          <h1 className="mt-4 text-2xl font-bold text-gray-900">
            Masuk ke {APP_NAME}
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Dashboard Orang Tua & Donatur
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <div className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </div>
          )}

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
            label="Kata Sandi"
            type="password"
            placeholder="Masukkan kata sandi"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            disabled={isLoading}
          />

          <Button type="submit" className="w-full" disabled={isLoading}>
            {submitting ? 'Memproses...' : 'Masuk'}
          </Button>
        </form>

        {/* Register link */}
        <p className="mt-6 text-center text-sm text-gray-500">
          Belum punya akun?{' '}
          <Link
            href="/register"
            className="font-medium text-teal-600 hover:text-teal-500"
          >
            Daftar di sini
          </Link>
        </p>

        {/* Public registration */}
        <p className="mt-2 text-center text-sm text-gray-500">
          Ingin mendaftarkan anak?{' '}
          <Link
            href="/daftar"
            className="font-medium text-teal-600 hover:text-teal-500"
          >
            Daftar Siswa Baru
          </Link>
        </p>

        {/* Dev mode: Login Cepat */}
        <div className="mt-6 border-t border-gray-200 pt-4">
          <p className="mb-2 text-center text-xs text-gray-400">
            Mode Development
          </p>
          <button
            type="button"
            onClick={() => {
              localStorage.setItem('dev_mode', 'true');
              document.cookie = 'dev_mode=true; path=/; max-age=3600';
              window.location.href = '/';
            }}
            className="w-full rounded-lg border border-emerald-300 bg-emerald-50 px-4 py-2.5 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-100"
          >
            🔓 Preview Dashboard
          </button>
        </div>
      </div>
    </div>
  );
}
