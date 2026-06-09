'use client';

import Link from 'next/link';
import { Button, Card, CardHeader, CardTitle, CardContent } from '@qalam/ui';
import { useKelasById } from '../logic/use-kelas';
import { ArrowLeft, Edit, BookOpen, Calendar, User } from 'lucide-react';

interface KelasDetailProps {
  id: string;
}

export default function KelasDetail({ id }: KelasDetailProps) {
  const { data: kelas, isLoading } = useKelasById(id);

  if (isLoading) {
    return (
      <div className="space-y-4">
        <div className="h-8 w-48 animate-pulse rounded bg-gray-200" />
        <div className="h-48 animate-pulse rounded-lg bg-gray-200" />
      </div>
    );
  }

  if (!kelas) {
    return (
      <div className="py-12 text-center">
        <p className="text-gray-500">Kelas tidak ditemukan</p>
        <Link href="/dashboard/kelas">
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
          <Link href="/dashboard/kelas">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{kelas.nama}</h1>
            <p className="text-sm text-gray-500">Detail Kelas</p>
          </div>
        </div>
        <Link href={`/dashboard/kelas/${kelas.id}/edit`}>
          <Button variant="outline" size="sm">
            <Edit className="mr-2 h-4 w-4" />
            Edit
          </Button>
        </Link>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Informasi Kelas</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-3">
            <BookOpen className="h-5 w-5 text-gray-400" />
            <div>
              <p className="text-xs text-gray-500">Nama Kelas</p>
              <p className="font-medium text-gray-900">{kelas.nama}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Calendar className="h-5 w-5 text-gray-400" />
            <div>
              <p className="text-xs text-gray-500">Tahun Ajar</p>
              <p className="font-medium text-gray-900">{kelas.tahunAjar}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <User className="h-5 w-5 text-gray-400" />
            <div>
              <p className="text-xs text-gray-500">Wali Kelas</p>
              <p className="font-medium text-gray-900">
                {kelas.waliKelasGuruId ? (
                  <span className="text-teal-600">{(kelas as any).waliKelasNama || 'Terdaftar'}</span>
                ) : (
                  <span className="text-gray-400">Belum ditentukan</span>
                )}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
