'use client';

import { useRouter } from 'next/navigation';
import { Card, CardHeader, CardTitle, CardContent, CardFooter, Button, Badge } from '@qalam/ui';
import { ArrowLeft, Mail, Phone, User, Building2, ShieldCheck } from 'lucide-react';
import Link from 'next/link';
import { usePenggunaDetail } from '../logic/use-pengguna';
import { formatDate, formatPhone } from '@qalam/utils';
import { cn } from '@qalam/ui';

interface PenggunaDetailProps {
  id: string;
}

/** Warna badge berdasarkan role */
function roleBadgeColor(role: string): string {
  const map: Record<string, string> = {
    owner: 'bg-red-100 text-red-800 border-red-200',
    admin_lembaga: 'bg-blue-100 text-blue-800 border-blue-200',
    admin_unit: 'bg-indigo-100 text-indigo-800 border-indigo-200',
    guru: 'bg-green-100 text-green-800 border-green-200',
    siswa: 'bg-purple-100 text-purple-800 border-purple-200',
    ortu: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    donatur: 'bg-teal-100 text-teal-800 border-teal-200',
  };
  return map[role] || 'bg-gray-100 text-gray-800 border-gray-200';
}

/** Label role yang rapi */
function roleLabel(role: string): string {
  const map: Record<string, string> = {
    owner: 'Owner',
    admin_lembaga: 'Admin Lembaga',
    admin_unit: 'Admin Unit',
    guru: 'Guru',
    siswa: 'Siswa',
    ortu: 'Orang Tua',
    donatur: 'Donatur',
  };
  return map[role] || role;
}

/** Ambil inisial dari nama */
function getInitials(nama: string): string {
  return nama
    .split(' ')
    .map((w) => w[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

export function PenggunaDetail({ id }: PenggunaDetailProps) {
  const router = useRouter();
  const { data: pengguna, isLoading, isError, error } = usePenggunaDetail(id);

  if (isLoading) {
    return (
      <Card className="max-w-2xl mx-auto animate-pulse">
        <CardContent className="p-6 space-y-4">
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 rounded-full bg-gray-200" />
            <div className="space-y-2">
              <div className="h-5 w-40 bg-gray-200 rounded" />
              <div className="h-4 w-56 bg-gray-200 rounded" />
            </div>
          </div>
          <div className="h-4 w-32 bg-gray-200 rounded" />
          <div className="h-20 w-full bg-gray-200 rounded" />
        </CardContent>
      </Card>
    );
  }

  if (isError) {
    return (
      <Card className="max-w-2xl mx-auto border-red-300">
        <CardContent className="p-6">
          <div className="text-red-600 font-medium">Gagal memuat data pengguna</div>
          <p className="text-sm text-red-500 mt-1">{(error as Error)?.message}</p>
          <Button variant="outline" className="mt-4" onClick={() => router.push('/dashboard/pengguna')}>
            Kembali
          </Button>
        </CardContent>
      </Card>
    );
  }

  if (!pengguna) {
    return (
      <Card className="max-w-2xl mx-auto">
        <CardContent className="p-6 text-center">
          <p className="text-muted-foreground">Pengguna tidak ditemukan</p>
          <Button variant="outline" className="mt-4" onClick={() => router.push('/dashboard/pengguna')}>
            Kembali ke Daftar
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Back button */}
      <Link href="/dashboard/pengguna">
        <Button variant="ghost">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Kembali
        </Button>
      </Link>

      {/* Profile card */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-4">
            {/* Avatar with initial fallback */}
            {pengguna.avatarUrl ? (
              <img
                src={pengguna.avatarUrl}
                alt={pengguna.nama}
                className="h-16 w-16 rounded-full object-cover"
              />
            ) : (
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/20">
                <span className="text-xl font-bold text-primary">
                  {getInitials(pengguna.nama)}
                </span>
              </div>
            )}
            <div>
              <CardTitle className="text-2xl">{pengguna.nama}</CardTitle>
              <p className="text-sm text-muted-foreground mt-1">
                Bergabung {formatDate(pengguna.createdAt)}
              </p>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Email */}
          <div className="flex items-center gap-3">
            <Mail className="h-5 w-5 text-muted-foreground shrink-0" />
            <span>{pengguna.email}</span>
          </div>

          {/* Phone */}
          <div className="flex items-center gap-3">
            <Phone className="h-5 w-5 text-muted-foreground shrink-0" />
            <span>{pengguna.phone ? formatPhone(pengguna.phone) : '—'}</span>
          </div>
        </CardContent>
      </Card>

      {/* Roles card */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 text-primary" />
            <CardTitle className="text-lg">Peran di Lembaga</CardTitle>
          </div>
        </CardHeader>
        <CardContent>
          {pengguna.roles.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              Pengguna ini belum memiliki peran di lembaga manapun.
            </p>
          ) : (
            <div className="space-y-3">
              {pengguna.roles.map((role, i) => (
                <div
                  key={`${role.lembagaId}-${i}`}
                  className="flex items-center justify-between rounded-lg border p-3"
                >
                  <div className="flex items-center gap-3">
                    <Building2 className="h-5 w-5 text-muted-foreground shrink-0" />
                    <span className="font-medium">{role.lembagaNama}</span>
                  </div>
                  <Badge className={cn('border', roleBadgeColor(role.role))}>
                    {roleLabel(role.role)}
                  </Badge>
                </div>
              ))}
            </div>
          )}
        </CardContent>
        <CardFooter className="border-t px-6 py-3">
          <Link href="/dashboard/pengguna">
            <Button variant="outline" size="sm">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Kembali ke Daftar
            </Button>
          </Link>
        </CardFooter>
      </Card>
    </div>
  );
}
