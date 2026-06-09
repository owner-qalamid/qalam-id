'use client';

import Link from 'next/link';
import { Button, Card, CardHeader, CardTitle, CardContent } from '@qalam/ui';
import { useGuruById } from '../logic/use-guru';
import { ArrowLeft, Edit, User, BookOpen } from 'lucide-react';

interface GuruDetailProps {
  id: string;
}

export default function GuruDetail({ id }: GuruDetailProps) {
  const { data: guru, isLoading } = useGuruById(id);

  if (isLoading) {
    return (
      <div className="space-y-4">
        <div className="h-8 w-48 animate-pulse rounded bg-gray-200" />
        <div className="h-48 animate-pulse rounded-lg bg-gray-200" />
      </div>
    );
  }

  if (!guru) {
    return (
      <div className="py-12 text-center">
        <p className="text-gray-500">Guru tidak ditemukan</p>
        <Link href="/dashboard/guru">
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
          <Link href="/dashboard/guru">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{guru.nama}</h1>
            <p className="text-sm text-gray-500">Detail Guru</p>
          </div>
        </div>
        <Link href={`/dashboard/guru/${guru.id}/edit`}>
          <Button variant="outline" size="sm">
            <Edit className="mr-2 h-4 w-4" />
            Edit
          </Button>
        </Link>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Informasi Guru</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-3">
            <User className="h-5 w-5 text-gray-400" />
            <div>
              <p className="text-xs text-gray-500">Nama Lengkap</p>
              <p className="font-medium text-gray-900">{guru.nama}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <BookOpen className="h-5 w-5 text-gray-400" />
            <div>
              <p className="text-xs text-gray-500">Mata Pelajaran</p>
              <p className="font-medium text-gray-900">
                {guru.mataPelajaran || '-'}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
