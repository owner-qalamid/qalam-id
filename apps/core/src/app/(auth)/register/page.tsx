'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { createBrowserClient } from '@qalam/auth';
import { Button, Input, Card, CardHeader, CardTitle, CardDescription, CardContent } from '@qalam/ui';

const registerSchema = z.object({
  lembagaNama: z
    .string()
    .min(3, 'Nama lembaga minimal 3 karakter')
    .max(255, 'Nama lembaga terlalu panjang'),
  subdomain: z
    .string()
    .min(3, 'Subdomain minimal 3 karakter')
    .max(100, 'Subdomain terlalu panjang')
    .regex(
      /^[a-z0-9-]+$/,
      'Subdomain hanya boleh berisi huruf kecil, angka, dan tanda hubung',
    ),
  email: z
    .string()
    .min(1, 'Email wajib diisi')
    .email('Format email tidak valid'),
  password: z
    .string()
    .min(8, 'Password minimal 8 karakter')
    .max(100, 'Password terlalu panjang'),
  confirmPassword: z.string().min(1, 'Konfirmasi password wajib diisi'),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Password tidak cocok',
  path: ['confirmPassword'],
});

type RegisterFormData = z.infer<typeof registerSchema>;

export default function RegisterPage() {
  const router = useRouter();
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      lembagaNama: '',
      subdomain: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
  });

  const onSubmit = async (data: RegisterFormData) => {
    setSubmitError(null);
    setSubmitting(true);

    try {
      const supabase = createBrowserClient();

      // 1. Check if subdomain is available
      const { data: existingLembaga } = await supabase
        .from('lembaga')
        .select('id')
        .eq('subdomain', data.subdomain)
        .maybeSingle();

      if (existingLembaga) {
        setSubmitError('Subdomain sudah digunakan. Silakan pilih yang lain.');
        setSubmitting(false);
        return;
      }

      // 2. Create the lembaga
      const { data: lembagaData, error: lembagaError } = await supabase
        .from('lembaga')
        .insert({
          nama: data.lembagaNama,
          subdomain: data.subdomain,
          tier: 'starter',
          kontak: { email: data.email },
        })
        .select('id')
        .single();

      if (lembagaError || !lembagaData) {
        setSubmitError(
          lembagaError?.message || 'Gagal membuat lembaga. Silakan coba lagi.',
        );
        setSubmitting(false);
        return;
      }

      // 3. Sign up the admin user
      const { data: authData, error: signUpError } =
        await supabase.auth.signUp({
          email: data.email,
          password: data.password,
          options: {
            data: {
              nama: `Admin ${data.lembagaNama}`,
            },
          },
        });

      if (signUpError || !authData.user) {
        // Rollback: delete the lembaga if signup fails
        await supabase.from('lembaga').delete().eq('id', lembagaData.id);
        setSubmitError(
          signUpError?.message || 'Gagal mendaftarkan akun. Silakan coba lagi.',
        );
        setSubmitting(false);
        return;
      }

      // 4. Link user to lembaga as admin_lembaga
      const { error: userLembagaError } = await supabase
        .from('user_lembaga')
        .insert({
          userId: authData.user.id,
          lembagaId: lembagaData.id,
          role: 'admin_lembaga',
        });

      if (userLembagaError) {
        // Non-critical, log but don't block
        console.error('Failed to link user to lembaga:', userLembagaError);
      }

      // 5. Create user profile
      const { error: userError } = await supabase.from('user').insert({
        id: authData.user.id,
        email: data.email,
        nama: `Admin ${data.lembagaNama}`,
      });

      if (userError) {
        console.error('Failed to create user profile:', userError);
      }

      setSuccess(true);
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Terjadi kesalahan. Silakan coba lagi.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (success) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-green-100">
              <svg
                className="h-7 w-7 text-green-600"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4.5 12.75l6 6 9-13.5"
                />
              </svg>
            </div>
            <CardTitle className="text-2xl font-bold">
              Pendaftaran Berhasil
            </CardTitle>
            <CardDescription className="mt-2">
              Lembaga Anda berhasil didaftarkan. Silakan cek email untuk
              verifikasi akun, lalu masuk ke dashboard.
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center">
            <Link href="/login">
              <Button className="w-full">Masuk ke Dashboard</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4 py-8">
      <Card className="w-full max-w-lg">
        <CardHeader className="space-y-1 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-teal-100">
            <span className="text-xl font-bold text-teal-700">Q</span>
          </div>
          <CardTitle className="text-2xl font-bold">
            Daftarkan Lembaga Baru
          </CardTitle>
          <CardDescription>
            Isi data lembaga pendidikan Anda untuk memulai
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {submitError && (
              <div className="rounded-md bg-red-50 p-3 text-sm text-red-600">
                {submitError}
              </div>
            )}

            <div className="space-y-2">
              <label
                htmlFor="lembagaNama"
                className="text-sm font-medium text-gray-700"
              >
                Nama Lembaga
              </label>
              <Input
                id="lembagaNama"
                placeholder="Contoh: TPQ Al-Ikhlas"
                {...register('lembagaNama')}
                className={errors.lembagaNama ? 'border-red-500' : ''}
              />
              {errors.lembagaNama && (
                <p className="text-xs text-red-500">
                  {errors.lembagaNama.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <label
                htmlFor="subdomain"
                className="text-sm font-medium text-gray-700"
              >
                Subdomain
              </label>
              <div className="flex items-center gap-1">
                <Input
                  id="subdomain"
                  placeholder="al-ikhlas"
                  {...register('subdomain')}
                  className={
                    errors.subdomain ? 'border-red-500' : ''
                  }
                />
                <span className="text-sm text-gray-400">.qalam.id</span>
              </div>
              {errors.subdomain && (
                <p className="text-xs text-red-500">
                  {errors.subdomain.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <label
                htmlFor="email"
                className="text-sm font-medium text-gray-700"
              >
                Email Admin
              </label>
              <Input
                id="email"
                type="email"
                placeholder="admin@example.com"
                {...register('email')}
                className={errors.email ? 'border-red-500' : ''}
              />
              {errors.email && (
                <p className="text-xs text-red-500">{errors.email.message}</p>
              )}
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <label
                  htmlFor="password"
                  className="text-sm font-medium text-gray-700"
                >
                  Password
                </label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Min. 8 karakter"
                  {...register('password')}
                  className={errors.password ? 'border-red-500' : ''}
                />
                {errors.password && (
                  <p className="text-xs text-red-500">
                    {errors.password.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="confirmPassword"
                  className="text-sm font-medium text-gray-700"
                >
                  Konfirmasi Password
                </label>
                <Input
                  id="confirmPassword"
                  type="password"
                  placeholder="Ulangi password"
                  {...register('confirmPassword')}
                  className={errors.confirmPassword ? 'border-red-500' : ''}
                />
                {errors.confirmPassword && (
                  <p className="text-xs text-red-500">
                    {errors.confirmPassword.message}
                  </p>
                )}
              </div>
            </div>

            <Button
              type="submit"
              className="w-full"
              disabled={submitting}
            >
              {submitting ? 'Memproses...' : 'Daftarkan Lembaga'}
            </Button>
          </form>

          <div className="mt-4 text-center text-sm text-gray-500">
            Sudah punya akun?{' '}
            <Link
              href="/login"
              className="font-medium text-teal-600 hover:text-teal-500"
            >
              Masuk
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
