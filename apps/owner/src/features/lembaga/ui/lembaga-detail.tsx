'use client';

import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardFooter, Button, Badge, Tabs, TabsList, TabsTrigger, TabsContent } from '@qalam/ui';
import { ArrowLeft, Edit, Trash2, ChevronUp, ChevronDown, Building2, Users, Phone, Mail, Globe, MapPin } from 'lucide-react';
import Link from 'next/link';
import { useLembagaById, useUpdateTier, useDeleteLembaga } from '../logic/use-lembaga';
import { LembagaTierBadge } from './lembaga-tier-badge';
import { UnitList } from './unit-list';
import { formatDate, formatPhone } from '@qalam/utils';

interface LembagaDetailProps {
  id: string;
}

export function LembagaDetail({ id }: LembagaDetailProps) {
  const router = useRouter();
  const { data: lembaga, isLoading, isError, error } = useLembagaById(id);
  const tierMutation = useUpdateTier(id);
  const deleteMutation = useDeleteLembaga();

  if (isLoading) {
    return (
      <Card className="max-w-4xl mx-auto animate-pulse">
        <CardContent className="p-6 space-y-4">
          <div className="h-8 w-48 bg-gray-200 rounded" />
          <div className="h-4 w-32 bg-gray-200 rounded" />
          <div className="h-20 w-full bg-gray-200 rounded" />
        </CardContent>
      </Card>
    );
  }

  if (isError) {
    return (
      <Card className="max-w-4xl mx-auto border-red-300">
        <CardContent className="p-6">
          <div className="text-red-600 font-medium">Gagal memuat data lembaga</div>
          <p className="text-sm text-red-500 mt-1">{(error as Error)?.message}</p>
          <Button variant="outline" className="mt-4" onClick={() => router.push('/lembaga')}>
            Kembali
          </Button>
        </CardContent>
      </Card>
    );
  }

  if (!lembaga) {
    return (
      <Card className="max-w-4xl mx-auto">
        <CardContent className="p-6 text-center">
          <p className="text-muted-foreground">Lembaga tidak ditemukan</p>
          <Button variant="outline" className="mt-4" onClick={() => router.push('/lembaga')}>
            Kembali ke Daftar
          </Button>
        </CardContent>
      </Card>
    );
  }

  const handleUpgrade = () => {
    if (lembaga.tier === 'premium') {
      tierMutation.mutate('starter');
    } else {
      tierMutation.mutate('premium');
    }
  };

  const handleDelete = () => {
    if (window.confirm(`Hapus lembaga "${lembaga.nama}"? Tindakan ini tidak dapat dibatalkan.`)) {
      deleteMutation.mutate(id, {
        onSuccess: () => router.push('/lembaga'),
      });
    }
  };

  const kontak = lembaga.kontak as { phone?: string; email?: string; website?: string } | null;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Back + Actions */}
      <div className="flex items-center justify-between">
        <Link href="/lembaga">
          <Button variant="ghost">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Kembali
          </Button>
        </Link>
        <div className="flex gap-2">
          <Link href={`/lembaga/${id}/edit`}>
            <Button variant="outline" size="sm">
              <Edit className="h-4 w-4 mr-2" />
              Edit
            </Button>
          </Link>
          <Button
            variant="destructive"
            size="sm"
            onClick={handleDelete}
            disabled={deleteMutation.isPending}
          >
            <Trash2 className="h-4 w-4 mr-2" />
            Hapus
          </Button>
        </div>
      </div>

      {/* Info Card */}
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div>
              <CardTitle className="text-2xl">{lembaga.nama}</CardTitle>
              <p className="text-sm text-muted-foreground mt-1">
                {lembaga.subdomain}.qalam.id
              </p>
            </div>
            <LembagaTierBadge tier={lembaga.tier as any} />
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Stats row */}
          <div className="grid grid-cols-3 gap-4">
            <div className="rounded-lg border p-4 text-center">
              <Building2 className="h-5 w-5 mx-auto text-primary mb-1" />
              <div className="text-2xl font-bold">{lembaga.units.length}</div>
              <div className="text-xs text-muted-foreground">Unit</div>
            </div>
            <div className="rounded-lg border p-4 text-center">
              <Users className="h-5 w-5 mx-auto text-primary mb-1" />
              <div className="text-2xl font-bold">{lembaga.totalUser}</div>
              <div className="text-xs text-muted-foreground">Pengguna</div>
            </div>
            <div className="rounded-lg border p-4 text-center">
              <div className="text-2xl font-bold">
                <LembagaTierBadge tier={lembaga.tier as any} className="justify-center" />
              </div>
              <Button
                variant="outline"
                size="sm"
                className="mt-2"
                onClick={handleUpgrade}
                disabled={tierMutation.isPending}
              >
                {lembaga.tier === 'premium' ? (
                  <><ChevronDown className="h-4 w-4 mr-1" />Turunkan ke Starter</>
                ) : (
                  <><ChevronUp className="h-4 w-4 mr-1" />Upgrade ke Premium</>
                )}
              </Button>
            </div>
          </div>

          {/* Detail info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="space-y-3">
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 text-muted-foreground shrink-0" />
                <span>{lembaga.alamat || '—'}</span>
              </div>
              {kontak?.phone && (
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-muted-foreground shrink-0" />
                  <span>{formatPhone(kontak.phone)}</span>
                </div>
              )}
            </div>
            <div className="space-y-3">
              {kontak?.email && (
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-muted-foreground shrink-0" />
                  <span>{kontak.email}</span>
                </div>
              )}
              {kontak?.website && (
                <div className="flex items-center gap-2">
                  <Globe className="h-4 w-4 text-muted-foreground shrink-0" />
                  <a
                    href={kontak.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline"
                  >
                    {kontak.website}
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Meta */}
          <div className="flex gap-6 text-xs text-muted-foreground border-t pt-3">
            <span>Dibuat: {formatDate(lembaga.createdAt)}</span>
            <span>Diperbarui: {formatDate(lembaga.updatedAt)}</span>
          </div>
        </CardContent>
      </Card>

      {/* Units Section */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">Unit</CardTitle>
            <Link href={`/lembaga/${id}/unit/baru`}>
              <Button size="sm">
                <Building2 className="h-4 w-4 mr-2" />
                Tambah Unit
              </Button>
            </Link>
          </div>
        </CardHeader>
        <CardContent>
          <UnitList lembagaId={id} />
        </CardContent>
      </Card>
    </div>
  );
}
