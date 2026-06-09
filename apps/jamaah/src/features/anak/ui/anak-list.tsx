'use client';

import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, Badge } from '@qalam/ui';
import { Users, ChevronRight } from 'lucide-react';
import type { AnakListItem } from '../data/anak.types';

function FotoInisial({ nama, size = 'md' }: { nama: string; size?: 'sm' | 'md' | 'lg' }) {
  const inisial = nama
    .split(' ')
    .map((k) => k[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const sizeClass = size === 'sm' ? 'w-10 h-10 text-sm' : size === 'lg' ? 'w-16 h-16 text-xl' : 'w-12 h-12 text-base';

  return (
    <div
      className={`${sizeClass} flex items-center justify-center rounded-full bg-emerald-100 text-emerald-700 font-bold`}
    >
      {inisial}
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  if (status === 'aktif') {
    return <Badge variant="success">Aktif</Badge>;
  }
  if (status === 'lulus') {
    return <Badge variant="secondary">Lulus</Badge>;
  }
  if (status === 'keluar') {
    return <Badge variant="destructive">Keluar</Badge>;
  }
  return <Badge variant="outline">{status}</Badge>;
}

interface AnakListProps {
  items: AnakListItem[];
  loading?: boolean;
}

export default function AnakList({ items, loading }: AnakListProps) {
  const router = useRouter();

  if (loading) {
    return (
      <div className="space-y-4 p-4">
        {[1, 2, 3].map((i) => (
          <Card key={i} className="animate-pulse">
            <CardContent className="flex items-center gap-4 p-4">
              <div className="w-12 h-12 rounded-full bg-gray-200" />
              <div className="flex-1 space-y-2">
                <div className="h-4 bg-gray-200 rounded w-1/2" />
                <div className="h-3 bg-gray-200 rounded w-1/3" />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-8 text-center text-gray-500">
        <Users className="w-16 h-16 mb-4 text-gray-300" />
        <p className="text-lg font-medium">Belum ada data anak</p>
        <p className="text-sm">Data anak Anda akan muncul di sini setelah terdaftar.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4">
      {items.map((anak) => (
        <Card
          key={anak.id}
          className="cursor-pointer hover:shadow-md transition-shadow"
          onClick={() => router.push(`/anak/${anak.id}`)}
        >
          <CardContent className="flex items-center gap-4 p-4">
            {anak.fotoUrl ? (
              <img
                src={anak.fotoUrl}
                alt={anak.nama}
                className="w-12 h-12 rounded-full object-cover"
              />
            ) : (
              <FotoInisial nama={anak.nama} />
            )}
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-gray-900 truncate">{anak.nama}</p>
              <div className="flex items-center gap-2 mt-1 text-sm text-gray-500">
                {anak.nis && <span>NIS: {anak.nis}</span>}
                {anak.kelas && (
                  <>
                    <span className="text-gray-300">|</span>
                    <span>{anak.kelas}</span>
                  </>
                )}
              </div>
              <div className="mt-2">
                <StatusBadge status={anak.status} />
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400 flex-shrink-0" />
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export { FotoInisial };
