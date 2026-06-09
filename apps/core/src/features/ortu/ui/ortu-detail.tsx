'use client';

import Link from 'next/link';
import { Button, Card, CardHeader, CardTitle, CardContent, Badge } from '@qalam/ui';
import { useOrtuById } from '../logic/use-ortu';
import { formatDate } from '@qalam/utils';
import { ArrowLeft, Edit, Mail, Phone, Users, User } from 'lucide-react';

interface OrtuDetailProps {
  id: string;
}

const hubunganLabels: Record<string, string> = {
  ayah: 'Ayah',
  ibu: 'Ibu',
  wali: 'Wali',
};

export default function OrtuDetail({ id }: OrtuDetailProps) {
  const { data: ortu, isLoading } = useOrtuById(id);

  if (isLoading) {
    return (
      <div className="space-y-4">
        <div className="h-8 w-48 animate-pulse rounded bg-gray-200" />
        <div className="h-64 animate-pulse rounded-lg bg-gray-200" />
      </div>
    );
  }

  if (!ortu) {
    return (
      <div className="py-12 text-center">
        <p className="text-gray-500">Orang tua tidak ditemukan</p>
        <Link href="/dashboard/ortu">
          <Button variant="outline" className="mt-4">Kembali</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/dashboard/ortu">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">{ortu.nama}</h1>
            <p className="text-sm text-gray-500">Detail Orang Tua / Wali</p>
          </div>
        </div>
        <Link href={`/dashboard/ortu/${ortu.id}/edit`}>
          <Button variant="outline" size="sm">
            <Edit className="mr-2 h-4 w-4" />
            Edit
          </Button>
        </Link>
      </div>

      {/* Profile Card */}
      <Card>
        <CardHeader>
          <CardTitle>Informasi Orang Tua</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-3">
            <User className="h-5 w-5 text-gray-400" />
            <div>
              <p className="text-xs text-gray-500">Nama Lengkap</p>
              <p className="font-medium text-gray-900">{ortu.nama}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Mail className="h-5 w-5 text-gray-400" />
            <div>
              <p className="text-xs text-gray-500">Email</p>
              <p className="font-medium text-gray-900">{ortu.email}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Phone className="h-5 w-5 text-gray-400" />
            <div>
              <p className="text-xs text-gray-500">Telepon</p>
              <p className="font-medium text-gray-900">{ortu.phone || '-'}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Linked Students Card */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-5 w-5" />
            Anak Terhubung ({ortu.anakList?.length || 0})
          </CardTitle>
        </CardHeader>
        <CardContent>
          {(!ortu.anakList || ortu.anakList.length === 0) ? (
            <p className="text-sm text-gray-500">Belum ada siswa yang terhubung.</p>
          ) : (
            <div className="divide-y">
              {ortu.anakList.map((anak) => (
                <div key={anak.siswaId} className="flex items-center justify-between py-3">
                  <div>
                    <Link
                      href={`/dashboard/siswa/${anak.siswaId}`}
                      className="font-medium text-teal-600 hover:underline"
                    >
                      {anak.nama}
                    </Link>
                    {anak.nis && (
                      <p className="text-xs text-gray-500">NIS: {anak.nis}</p>
                    )}
                  </div>
                  <Badge variant="secondary">{hubunganLabels[anak.hubungan] || anak.hubungan}</Badge>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
