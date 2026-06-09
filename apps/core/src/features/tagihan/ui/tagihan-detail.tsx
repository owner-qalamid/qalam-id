'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Plus } from 'lucide-react';
import { Button, Badge, Card, CardHeader, CardTitle, CardContent } from '@qalam/ui';
import { formatCurrency, formatDate } from '@qalam/utils';
import { useTagihanById } from '../logic/use-tagihan';
import {
  JENIS_TAGIHAN_LABEL,
  STATUS_TAGIHAN_LABEL,
  METODE_PEMBAYARAN_LABEL,
} from '../data/tagihan.types';
import { PembayaranForm } from './pembayaran-form';

const statusVariant = (status: string) => {
  switch (status) {
    case 'lunas':
      return 'success' as const;
    case 'belum_lunas':
      return 'destructive' as const;
    case 'angsuran':
      return 'warning' as const;
    default:
      return 'secondary' as const;
  }
};

export function TagihanDetail({ id }: { id: string }) {
  const router = useRouter();
  const { data: tagihan, isLoading } = useTagihanById(id);
  const [showPembayaranForm, setShowPembayaranForm] = useState(false);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <p className="text-gray-500">Memuat data tagihan...</p>
      </div>
    );
  }

  if (!tagihan) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <p className="text-gray-500">Tagihan tidak ditemukan</p>
        <Button
          variant="outline"
          className="mt-4"
          onClick={() => router.push('/dashboard/tagihan')}
        >
          Kembali
        </Button>
      </div>
    );
  }

  const months = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
  ];

  const totalBayar =
    tagihan.pembayaran?.reduce((sum, p) => sum + p.jumlah, 0) || 0;
  const sisaTagihan = tagihan.jumlah - totalBayar;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="sm" onClick={() => router.back()}>
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Detail Tagihan
          </h1>
          <p className="text-sm text-gray-500">
            {tagihan.siswa?.nama} ({tagihan.siswa?.nis})
          </p>
        </div>
      </div>

      {/* Info Tagihan */}
      <Card>
        <CardHeader>
          <CardTitle>Informasi Tagihan</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
            <div>
              <p className="text-xs text-gray-500">Jenis</p>
              <p className="font-medium">
                {JENIS_TAGIHAN_LABEL[tagihan.jenis] || tagihan.jenis}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Periode</p>
              <p className="font-medium">
                {months[tagihan.bulan - 1]} {tagihan.tahun}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Status</p>
              <Badge variant={statusVariant(tagihan.status)}>
                {STATUS_TAGIHAN_LABEL[tagihan.status] || tagihan.status}
              </Badge>
            </div>
            <div>
              <p className="text-xs text-gray-500">Jumlah Tagihan</p>
              <p className="text-lg font-bold text-gray-900">
                {formatCurrency(tagihan.jumlah)}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Total Dibayar</p>
              <p className="text-lg font-bold text-green-600">
                {formatCurrency(totalBayar)}
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Sisa Tagihan</p>
              <p className="text-lg font-bold text-red-600">
                {formatCurrency(Math.max(0, sisaTagihan))}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Riwayat Pembayaran */}
      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Riwayat Pembayaran</CardTitle>
          {tagihan.status !== 'lunas' && (
            <Button
              size="sm"
              onClick={() => setShowPembayaranForm(true)}
            >
              <Plus className="mr-1 h-4 w-4" />
              Catat Pembayaran
            </Button>
          )}
        </CardHeader>
        <CardContent>
          {!tagihan.pembayaran || tagihan.pembayaran.length === 0 ? (
            <p className="py-4 text-center text-sm text-gray-500">
              Belum ada pembayaran
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b text-left text-xs text-gray-500">
                    <th className="pb-2 font-medium">Tanggal</th>
                    <th className="pb-2 font-medium">Metode</th>
                    <th className="pb-2 font-medium">Jumlah</th>
                    <th className="pb-2 font-medium">Bukti</th>
                  </tr>
                </thead>
                <tbody>
                  {tagihan.pembayaran.map((p) => (
                    <tr key={p.id} className="border-b last:border-0">
                      <td className="py-2">
                        {formatDate(p.tanggal)}
                      </td>
                      <td className="py-2">
                        {METODE_PEMBAYARAN_LABEL[p.metode] || p.metode}
                      </td>
                      <td className="py-2 font-medium">
                        {formatCurrency(p.jumlah)}
                      </td>
                      <td className="py-2">
                        {p.buktiUrl ? (
                          <a
                            href={p.buktiUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-teal-600 hover:underline"
                          >
                            Lihat
                          </a>
                        ) : (
                          <span className="text-gray-400">-</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="border-t font-medium">
                    <td className="py-2 text-gray-700" colSpan={2}>
                      Total
                    </td>
                    <td className="py-2 text-green-600">
                      {formatCurrency(totalBayar)}
                    </td>
                    <td />
                  </tr>
                </tfoot>
              </table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Pembayaran Form Modal */}
      {showPembayaranForm && (
        <PembayaranForm
          tagihanId={id}
          sisaTagihan={Math.max(0, sisaTagihan)}
          onClose={() => setShowPembayaranForm(false)}
        />
      )}
    </div>
  );
}
