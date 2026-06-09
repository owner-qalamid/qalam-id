'use client';

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent, Badge } from '@qalam/ui';
import { formatCurrency, formatDate } from '@qalam/utils';
import type { DonasiWithUnit, DonasiStatus } from '../data/donasi.types';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface DonasiRiwayatProps {
  donasiList: DonasiWithUnit[];
  isLoading: boolean;
}

const statusConfig: Record<DonasiStatus, { label: string; className: string }> = {
  pending: { label: 'Pending', className: 'bg-yellow-100 text-yellow-800 border-yellow-300' },
  terkonfirmasi: { label: 'Terkonfirmasi', className: 'bg-green-100 text-green-800 border-green-300' },
  batal: { label: 'Batal', className: 'bg-red-100 text-red-800 border-red-300' },
};

function truncate(text: string, max: number) {
  if (!text) return '';
  return text.length > max ? text.slice(0, max) + '...' : text;
}

export default function DonasiRiwayat({ donasiList, isLoading }: DonasiRiwayatProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Riwayat Donasi</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="animate-pulse h-20 bg-gray-100 rounded-lg" />
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!donasiList || donasiList.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Riwayat Donasi</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-500 text-center py-8">
            Belum ada donasi. Yuk, mulai berdonasi!
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Riwayat Donasi ({donasiList.length})</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {donasiList.map((donasi) => {
            const cfg = statusConfig[donasi.status as DonasiStatus] || statusConfig.pending;
            const isExpanded = expandedId === donasi.id;

            return (
              <div
                key={donasi.id}
                className="border border-gray-200 rounded-lg p-4 hover:border-gray-300 transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-semibold text-lg">
                        {formatCurrency(donasi.jumlah)}
                      </span>
                      <Badge className={`text-xs px-2 py-0.5 rounded-full border ${cfg.className}`}>
                        {cfg.label}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-500">
                      {formatDate(donasi.tanggal)}
                    </p>
                    {donasi.unit && (
                      <p className="text-xs text-gray-400 mt-0.5">
                        Unit: {donasi.unit.nama}
                      </p>
                    )}
                  </div>
                  {donasi.keterangan && (
                    <button
                      onClick={() => setExpandedId(isExpanded ? null : donasi.id)}
                      className="text-gray-400 hover:text-gray-600 p-1"
                    >
                      {isExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                    </button>
                  )}
                </div>
                {donasi.keterangan && isExpanded && (
                  <p className="text-sm text-gray-600 mt-2 pt-2 border-t border-gray-100">
                    {donasi.keterangan}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
