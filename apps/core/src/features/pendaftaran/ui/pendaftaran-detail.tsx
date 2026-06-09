'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Button,
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  Badge,
} from '@qalam/ui';
import { usePendaftaranById, useUpdatePendaftaranStatus, useKonfirmasiPendaftaran } from '../logic/use-pendaftaran';
import { useTenant } from '@/lib/tenant-context';
import { formatDate } from '@qalam/utils';
import {
  ArrowLeft,
  CheckCircle,
  XCircle,
  UserCheck,
  Calendar,
  MapPin,
  School,
  User,
} from 'lucide-react';

interface PendaftaranDetailProps {
  id: string;
}

const statusColors: Record<string, 'default' | 'secondary' | 'destructive' | 'outline'> = {
  pending: 'secondary',
  diterima: 'default',
  ditolak: 'destructive',
};

const statusLabels: Record<string, string> = {
  pending: 'Pending',
  diterima: 'Diterima',
  ditolak: 'Ditolak',
};

export default function PendaftaranDetail({ id }: PendaftaranDetailProps) {
  const router = useRouter();
  const { lembagaId, units } = useTenant();
  const { data: pendaftaran, isLoading } = usePendaftaranById(id);
  const updateStatus = useUpdatePendaftaranStatus();
  const konfirmasi = useKonfirmasiPendaftaran();

  if (isLoading) {
    return (
      <div className="space-y-4">
        <div className="h-8 w-48 animate-pulse rounded bg-gray-200" />
        <div className="h-64 animate-pulse rounded-lg bg-gray-200" />
      </div>
    );
  }

  if (!pendaftaran) {
    return (
      <div className="py-12 text-center">
        <p className="text-gray-500">Pendaftaran tidak ditemukan</p>
        <Link href="/dashboard/pendaftaran">
          <Button variant="outline" className="mt-4">Kembali</Button>
        </Link>
      </div>
    );
  }

  const calonData = pendaftaran.calonSiswaData as {
    nama?: string;
    tanggalLahir?: string;
    jenisKelamin?: string;
    alamat?: string;
    asalSekolah?: string;
    kontakOrtu?: {
      namaAyah?: string;
      namaIbu?: string;
      telepon?: string;
      email?: string;
    };
  } | null;

  const handleAccept = async () => {
    const targetUnitId = pendaftaran.unitId || units[0]?.id;
    if (!targetUnitId) {
      alert('Unit tidak ditemukan untuk konfirmasi pendaftaran.');
      return;
    }
    await updateStatus.mutateAsync({ id: pendaftaran.id, status: 'diterima' });
    router.refresh();
  };

  const handleReject = async () => {
    const catatan = prompt('Alasan penolakan:');
    await updateStatus.mutateAsync({
      id: pendaftaran.id,
      status: 'ditolak',
      catatan: catatan || undefined,
    });
    router.refresh();
  };

  const handleKonfirmasi = async () => {
    const targetUnitId = pendaftaran.unitId || units[0]?.id;
    if (!targetUnitId) {
      alert('Unit tidak ditemukan.');
      return;
    }
    if (confirm('Konfirmasi pendaftaran ini? Data calon siswa akan dijadikan siswa aktif.')) {
      await konfirmasi.mutateAsync({ id: pendaftaran.id, unitId: targetUnitId });
      router.push('/dashboard/siswa');
    }
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/dashboard/pendaftaran">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="h-4 w-4" />
            </Button>
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              {calonData?.nama || 'Detail Pendaftaran'}
            </h1>
            <p className="text-sm text-gray-500">Detail Pendaftaran Siswa Baru</p>
          </div>
        </div>
        <Badge variant={statusColors[pendaftaran.status] || 'outline'}>
          {statusLabels[pendaftaran.status] || pendaftaran.status}
        </Badge>
      </div>

      {/* Data Calon Siswa */}
      <Card>
        <CardHeader>
          <CardTitle>Data Calon Siswa</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-3">
            <User className="h-5 w-5 text-gray-400" />
            <div>
              <p className="text-xs text-gray-500">Nama Lengkap</p>
              <p className="font-medium text-gray-900">{calonData?.nama || '-'}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Calendar className="h-5 w-5 text-gray-400" />
            <div>
              <p className="text-xs text-gray-500">Tanggal Lahir</p>
              <p className="font-medium text-gray-900">
                {calonData?.tanggalLahir ? formatDate(calonData.tanggalLahir) : '-'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <User className="h-5 w-5 text-gray-400" />
            <div>
              <p className="text-xs text-gray-500">Jenis Kelamin</p>
              <p className="font-medium text-gray-900">
                {calonData?.jenisKelamin === 'L'
                  ? 'Laki-laki'
                  : calonData?.jenisKelamin === 'P'
                    ? 'Perempuan'
                    : '-'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <MapPin className="h-5 w-5 text-gray-400" />
            <div>
              <p className="text-xs text-gray-500">Alamat</p>
              <p className="font-medium text-gray-900">{calonData?.alamat || '-'}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <School className="h-5 w-5 text-gray-400" />
            <div>
              <p className="text-xs text-gray-500">Asal Sekolah</p>
              <p className="font-medium text-gray-900">{calonData?.asalSekolah || '-'}</p>
            </div>
          </div>

          {pendaftaran.unitNama && (
            <div className="flex items-center gap-3">
              <UserCheck className="h-5 w-5 text-gray-400" />
              <div>
                <p className="text-xs text-gray-500">Unit Tujuan</p>
                <p className="font-medium text-gray-900">{pendaftaran.unitNama}</p>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Kontak Orang Tua */}
      {calonData?.kontakOrtu && (
        <Card>
          <CardHeader>
            <CardTitle>Kontak Orang Tua</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {calonData.kontakOrtu.namaAyah && (
              <p className="text-sm">
                <span className="text-gray-500">Ayah:</span>{' '}
                <span className="font-medium">{calonData.kontakOrtu.namaAyah}</span>
              </p>
            )}
            {calonData.kontakOrtu.namaIbu && (
              <p className="text-sm">
                <span className="text-gray-500">Ibu:</span>{' '}
                <span className="font-medium">{calonData.kontakOrtu.namaIbu}</span>
              </p>
            )}
            {calonData.kontakOrtu.telepon && (
              <p className="text-sm">
                <span className="text-gray-500">Telepon:</span>{' '}
                <span className="font-medium">{calonData.kontakOrtu.telepon}</span>
              </p>
            )}
            {calonData.kontakOrtu.email && (
              <p className="text-sm">
                <span className="text-gray-500">Email:</span>{' '}
                <span className="font-medium">{calonData.kontakOrtu.email}</span>
              </p>
            )}
          </CardContent>
        </Card>
      )}

      {/* Actions */}
      {pendaftaran.status === 'pending' && (
        <div className="flex flex-wrap gap-3 justify-end">
          <Button variant="destructive" onClick={handleReject}>
            <XCircle className="mr-2 h-4 w-4" />
            Tolak
          </Button>
          <Button variant="outline" onClick={handleAccept}>
            <CheckCircle className="mr-2 h-4 w-4 text-green-600" />
            Terima (Manual)
          </Button>
          <Button onClick={handleKonfirmasi}>
            <UserCheck className="mr-2 h-4 w-4" />
            Konfirmasi & Jadikan Siswa
          </Button>
        </div>
      )}
    </div>
  );
}
