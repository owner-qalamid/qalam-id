'use client';

import Link from 'next/link';
import { Button, Card, CardHeader, CardTitle, CardContent, Badge } from '@qalam/ui';
import { useSiswaById } from '../logic/use-siswa';
import { formatDate } from '@qalam/utils';
import { ArrowLeft, Edit, Calendar, User, Hash, BadgeInfo } from 'lucide-react';

interface SiswaDetailProps {
  id: string;
}

const statusColors: Record<string, 'default' | 'secondary' | 'destructive' | 'outline'> = {
  aktif: 'default',
  alumni: 'secondary',
  keluar: 'destructive',
  lulus: 'outline',
};

export default function SiswaDetail({ id }: SiswaDetailProps) {
  const { data: siswa, isLoading } = useSiswaById(id);

  if (isLoading) {
    return (
      <div className="space-y-4">
        <div className="h-8 w-48 animate-pulse rounded bg-gray-200" />
        <div className="h-64 animate-pulse rounded-lg bg-gray-200" />
      </div>
    );
  }

  if (!siswa) {
    return (
      <div className="py-12 text-center">
        <p className="text-gray-500">Siswa tidak ditemukan</p>
        <Link href="/dashboard/siswa">
          <Button variant="outline" className="mt-4">
            Kembali
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/dashboard/siswa">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{siswa.nama}</h1>
            <p className="text-sm text-gray-500">Detail Siswa</p>
          </div>
        </div>
        <Link href={`/dashboard/siswa/${siswa.id}/edit`}>
          <Button variant="outline" size="sm">
            <Edit className="mr-2 h-4 w-4" />
            Edit
          </Button>
        </Link>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Informasi Siswa</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-3">
            <User className="h-5 w-5 text-gray-400" />
            <div>
              <p className="text-xs text-gray-500">Nama Lengkap</p>
              <p className="font-medium text-gray-900">{siswa.nama}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Hash className="h-5 w-5 text-gray-400" />
            <div>
              <p className="text-xs text-gray-500">NIS</p>
              <p className="font-medium text-gray-900">
                {siswa.nis || '-'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Calendar className="h-5 w-5 text-gray-400" />
            <div>
              <p className="text-xs text-gray-500">Tanggal Lahir</p>
              <p className="font-medium text-gray-900">
                {siswa.tanggalLahir
                  ? formatDate(siswa.tanggalLahir)
                  : '-'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <User className="h-5 w-5 text-gray-400" />
            <div>
              <p className="text-xs text-gray-500">Jenis Kelamin</p>
              <p className="font-medium text-gray-900">
                {siswa.jenisKelamin === 'L'
                  ? 'Laki-laki'
                  : siswa.jenisKelamin === 'P'
                    ? 'Perempuan'
                    : '-'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <BadgeInfo className="h-5 w-5 text-gray-400" />
            <div>
              <p className="text-xs text-gray-500">Status</p>
              <Badge
                variant={statusColors[siswa.status] || 'outline'}
              >
                {siswa.status}
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
