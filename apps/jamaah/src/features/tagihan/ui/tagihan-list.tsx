'use client';

import { useRouter } from 'next/navigation';
import { useMemo } from 'react';
import { Card, CardContent, Badge } from '@qalam/ui';
import { CreditCard, ChevronRight } from 'lucide-react';
import { formatCurrency } from '@qalam/utils';
import { namaBulan } from '../logic/use-tagihan';
import type { TagihanListItem } from '../data/tagihan.types';

function TagihanStatusBadge({ status, sisa }: { status: string; sisa: number }) {
  if (status === 'lunas') {
    return <Badge variant="success">Lunas</Badge>;
  }
  if (status === 'cicil') {
    return <Badge variant="warning">Cicil (Rp{sisa.toLocaleString('id-ID')})</Badge>;
  }
  // overdue — if belum_lunas and old
  return <Badge variant="destructive">Belum Lunas</Badge>;
}

function JenisLabel({ jenis }: { jenis: string }) {
  const labels: Record<string, string> = {
    spp: 'SPP',
    gedung: 'Gedung',
    daftar_ulang: 'Daftar Ulang',
    ekstra: 'Ekstrakurikuler',
    lainnya: 'Lainnya',
  };
  return <span className="text-xs text-gray-500">{labels[jenis] || jenis}</span>;
}

interface TagihanListProps {
  items: TagihanListItem[];
  loading?: boolean;
}

export default function TagihanList({ items, loading }: TagihanListProps) {
  const router = useRouter();

  // Group by siswa
  const grouped = useMemo(() => {
    const map = new Map<string, { nama: string; tagihan: TagihanListItem[] }>();
    items.forEach((item) => {
      if (!map.has(item.siswaId)) {
        map.set(item.siswaId, { nama: item.siswaNama, tagihan: [] });
      }
      map.get(item.siswaId)!.tagihan.push(item);
    });
    return Array.from(map.entries()).map(([siswaId, data]) => ({ siswaId, ...data }));
  }, [items]);

  if (loading) {
    return (
      <div className="space-y-4 p-4">
        {[1, 2].map((i) => (
          <div key={i} className="animate-pulse space-y-2">
            <div className="h-5 bg-gray-200 rounded w-1/3" />
            <Card>
              <CardContent className="p-4 space-y-3">
                <div className="h-4 bg-gray-200 rounded w-3/4" />
                <div className="h-4 bg-gray-200 rounded w-1/2" />
              </CardContent>
            </Card>
          </div>
        ))}
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-8 text-center text-gray-500">
        <CreditCard className="w-16 h-16 mb-4 text-gray-300" />
        <p className="text-lg font-medium">Belum ada tagihan</p>
        <p className="text-sm">Tidak ada tagihan yang perlu dibayar saat ini.</p>
      </div>
    );
  }

  return (
    <div className="p-4 space-y-6">
      {grouped.map((group) => (
        <div key={group.siswaId}>
          <h2 className="text-sm font-semibold text-gray-700 mb-2 px-1">
            {group.nama}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {group.tagihan.map((t) => (
              <Card
                key={t.id}
                className="cursor-pointer hover:shadow-md transition-shadow"
                onClick={() => router.push(`/tagihan/${t.id}`)}
              >
                <CardContent className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <JenisLabel jenis={t.jenis} />
                        <TagihanStatusBadge status={t.status} sisa={t.sisa} />
                      </div>
                      <p className="text-lg font-bold text-gray-900 mt-1">
                        {namaBulan(t.bulan)} {t.tahun}
                      </p>
                      <p className="text-sm text-gray-500 mt-1">
                        {formatCurrency(t.jumlah)}
                      </p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-400 flex-shrink-0 mt-1" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
