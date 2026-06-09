'use client';

import Image from 'next/image';
import { Card, CardContent, Badge, cn } from '@qalam/ui';
import type { SiswaProfile } from '../data/dashboard.types';

interface SiswaProfileCardProps {
  profile: SiswaProfile | null | undefined;
  loading?: boolean;
  kelas?: { nama: string } | null | undefined;
}

export default function SiswaProfileCard({
  profile,
  loading,
  kelas,
}: SiswaProfileCardProps) {
  if (loading) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="flex animate-pulse items-center gap-4">
            <div className="h-20 w-20 rounded-full bg-gray-200" />
            <div className="flex-1 space-y-2">
              <div className="h-5 w-40 rounded bg-gray-200" />
              <div className="h-4 w-24 rounded bg-gray-200" />
              <div className="h-4 w-32 rounded bg-gray-200" />
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!profile) {
    return (
      <Card>
        <CardContent className="p-6 text-center text-sm text-gray-500">
          Data siswa tidak ditemukan
        </CardContent>
      </Card>
    );
  }

  const initial = profile.nama.charAt(0).toUpperCase();
  const statusColor =
    profile.status === 'aktif'
      ? 'bg-green-100 text-green-700'
      : profile.status === 'lulus'
        ? 'bg-blue-100 text-blue-700'
        : 'bg-gray-100 text-gray-600';

  return (
    <Card>
      <CardContent className="flex flex-col items-center gap-4 p-6 sm:flex-row sm:items-start">
        {/* Foto */}
        <div className="flex-shrink-0">
          {profile.fotoUrl ? (
            <Image
              src={profile.fotoUrl}
              alt={profile.nama}
              width={80}
              height={80}
              className="h-20 w-20 rounded-full object-cover ring-2 ring-teal-100"
            />
          ) : (
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-teal-100 text-2xl font-bold text-teal-700 ring-2 ring-teal-100">
              {initial}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="flex-1 space-y-1 text-center sm:text-left">
          <h2 className="text-xl font-bold text-gray-900">{profile.nama}</h2>
          <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
            <span className="text-sm text-gray-500">NIS: {profile.nis}</span>
            {kelas?.nama && (
              <Badge variant="secondary" className="text-xs">
                {kelas.nama}
              </Badge>
            )}
            <Badge
              className={cn('text-xs', statusColor)}
            >
              {profile.status === 'aktif'
                ? 'Aktif'
                : profile.status === 'lulus'
                  ? 'Lulus'
                  : profile.status === 'alumni'
                    ? 'Alumni'
                    : profile.status === 'keluar'
                      ? 'Keluar'
                      : profile.status || '-'}
            </Badge>
          </div>
          {profile.jenisKelamin && (
            <p className="text-xs text-gray-400">
              {profile.jenisKelamin === 'L' ? 'Laki-laki' : 'Perempuan'}
              {profile.tanggalLahir && ` • ${profile.tanggalLahir}`}
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
