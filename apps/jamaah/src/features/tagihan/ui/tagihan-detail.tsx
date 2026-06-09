'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, Badge, Button } from '@qalam/ui';
import { ArrowLeft, CreditCard } from 'lucide-react';
import { formatCurrency, formatDate } from '@qalam/utils';
import { namaBulan, useTagihanById } from '../logic/use-tagihan';
import TagihanBayarForm from './tagihan-bayar-form';

interface TagihanDetailProps {
  tagihanId: string;
  onBack?: () => void;
}

export default function TagihanDetail({ tagihanId, onBack }: TagihanDetailProps) {
  const { data: tagihan, isLoading } = useTagihanById(tagihanId);
  const [showBayar, setShowBayar] = useState(false);

  if (isLoading) {
    return (
      <div className="p-4 space-y-4 animate-pulse">
        <div className="h-8 bg-gray-200 rounded w-1/3" />
        <div className="h-32 bg-gray-100 rounded-lg" />
        <div className="h-24 bg-gray-100 rounded-lg" />
      </div>
    );
  }

  if (!tagihan) {
    return (
      <div className="p-4 text-center text-gray-500">
        <p className="text-lg">Tagihan tidak ditemukan</p>
        <Button variant="outline" className="mt-4" onClick={onBack}>
          Kembali
        </Button>
      </div>
    );
  }

  const statusBadge = () => {
    if (tagihan.status === 'lunas') return <Badge variant="success">Lunas</Badge>;
    if (tagihan.status === 'cicil') return <Badge variant="warning">Cicil</Badge>;
    return <Badge variant="destructive">Belum Lunas</Badge>;
  };

  const jenisLabel: Record<string, string> = {
    spp: 'SPP',
    gedung: 'Gedung',
    daftar_ulang: 'Daftar Ulang',
    ekstra: 'Ekstrakurikuler',
    lainnya: 'Lainnya',
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="flex items-center gap-3 p-4">
          <button onClick={onBack} className="p-1 hover:bg-gray-100 rounded-full">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-lg font-bold text-gray-900">Detail Tagihan</h1>
            <p className="text-sm text-gray-500">
              {tagihan.siswaNama} — {namaBulan(tagihan.bulan)} {tagihan.tahun}
            </p>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* Info Tagihan */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base flex items-center gap-2">
              <CreditCard className="w-4 h-4" />
              Informasi Tagihan
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-0 space-y-3">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-gray-500">Jenis</p>
                <p className="font-medium text-gray-900">{jenisLabel[tagihan.jenis] || tagihan.jenis}</p>
              </div>
              <div>
                <p className="text-gray-500">Status</p>
                <div className="mt-0.5">{statusBadge()}</div>
              </div>
              <div>
                <p className="text-gray-500">Bulan</p>
                <p className="font-medium text-gray-900">{namaBulan(tagihan.bulan)}</p>
              </div>
              <div>
                <p className="text-gray-500">Tahun</p>
                <p className="font-medium text-gray-900">{tagihan.tahun}</p>
              </div>
              <div>
                <p className="text-gray-500">Total Tagihan</p>
                <p className="font-bold text-lg text-gray-900">{formatCurrency(tagihan.jumlah)}</p>
              </div>
              <div>
                <p className="text-gray-500">Sisa</p>
                <p className={`font-bold text-lg ${tagihan.sisa > 0 ? 'text-red-600' : 'text-emerald-600'}`}>
                  {formatCurrency(tagihan.sisa)}
                </p>
              </div>
            </div>

            {tagihan.sisa > 0 && (
              <Button
                className="w-full mt-2"
                onClick={() => setShowBayar(true)}
              >
                Bayar Sekarang
              </Button>
            )}
          </CardContent>
        </Card>

        {/* Riwayat Pembayaran */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Riwayat Pembayaran</CardTitle>
          </CardHeader>
          <CardContent className="p-4 pt-0">
            {tagihan.pembayaran.length === 0 ? (
              <p className="text-sm text-gray-500 text-center py-4">
                Belum ada pembayaran
              </p>
            ) : (
              <div className="divide-y">
                {tagihan.pembayaran.map((p) => (
                  <div key={p.id} className="flex items-center justify-between py-3">
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {formatDate(p.tanggal)}
                      </p>
                      <p className="text-xs text-gray-500 capitalize">
                        {p.metode}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-emerald-600">
                        {formatCurrency(p.jumlah)}
                      </p>
                      {p.buktiUrl && (
                        <a
                          href={p.buktiUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs text-blue-600 hover:underline"
                        >
                          Lihat bukti
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Modal Bayar */}
      {showBayar && (
        <TagihanBayarForm
          tagihanId={tagihan.id}
          sisa={tagihan.sisa}
          onClose={() => setShowBayar(false)}
          onSuccess={() => setShowBayar(false)}
        />
      )}
    </div>
  );
}
