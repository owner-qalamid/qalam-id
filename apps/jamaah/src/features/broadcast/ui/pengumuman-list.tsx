'use client';

import { Card, CardHeader, CardTitle, CardContent, Badge } from '@qalam/ui';
import { formatDate } from '@qalam/utils';
import type { PengumumanWithUnit } from '../data/broadcast.types';
import { Newspaper } from 'lucide-react';

interface PengumumanListProps {
  pengumuman: PengumumanWithUnit[];
  isLoading: boolean;
}

export default function PengumumanList({ pengumuman, isLoading }: PengumumanListProps) {
  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Newspaper className="h-5 w-5" />
            Pengumuman
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[1, 2].map((i) => (
              <div key={i} className="animate-pulse h-24 bg-gray-100 rounded-lg" />
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!pengumuman || pengumuman.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Newspaper className="h-5 w-5" />
            Pengumuman
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-500 text-center py-8">
            Belum ada pengumuman.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Newspaper className="h-5 w-5 text-emerald-600" />
          Pengumuman ({pengumuman.length})
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {pengumuman.map((p) => (
            <div
              key={p.id}
              className="border border-gray-200 rounded-lg p-4 hover:border-gray-300 transition-colors"
            >
              <h3 className="font-semibold text-gray-900">{p.judul}</h3>
              <p className="text-xs text-gray-400 mt-1">
                {p.publishedAt
                  ? formatDate(p.publishedAt)
                  : formatDate(p.createdAt)}
              </p>
              {p.unit && (
                <Badge className="mt-1 text-xs bg-orange-50 text-orange-700 border-orange-200">
                  {p.unit.nama}
                </Badge>
              )}
              <p className="text-sm text-gray-600 mt-2">{p.isi}</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
