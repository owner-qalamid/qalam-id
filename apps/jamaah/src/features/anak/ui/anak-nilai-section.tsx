'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@qalam/ui';
import { useAnakNilai } from '../logic/use-anak';

function NilaiWarna({ nilai }: { nilai: number }) {
  let colorClass = 'text-red-600 bg-red-50';
  if (nilai >= 85) colorClass = 'text-emerald-600 bg-emerald-50';
  else if (nilai >= 70) colorClass = 'text-yellow-600 bg-yellow-50';

  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-sm font-medium ${colorClass}`}>
      {nilai}
    </span>
  );
}

interface AnakNilaiSectionProps {
  siswaId: string;
  semester?: string;
}

export default function AnakNilaiSection({ siswaId, semester }: AnakNilaiSectionProps) {
  const { data: nilaiList, isLoading } = useAnakNilai(siswaId, semester);

  if (isLoading) {
    return (
      <Card>
        <CardContent className="p-4 space-y-3 animate-pulse">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="flex justify-between">
              <div className="h-4 bg-gray-200 rounded w-1/2" />
              <div className="h-6 bg-gray-200 rounded w-12" />
            </div>
          ))}
        </CardContent>
      </Card>
    );
  }

  if (!nilaiList || nilaiList.length === 0) {
    return (
      <Card>
        <CardContent className="p-8 text-center text-gray-500">
          <p>Belum ada data nilai untuk semester ini.</p>
        </CardContent>
      </Card>
    );
  }

  const rataRata = Math.round(
    nilaiList.reduce((sum, n) => sum + n.nilai, 0) / nilaiList.length,
  );

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-base">Daftar Nilai</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="divide-y">
          {nilaiList.map((nilai) => (
            <div
              key={nilai.id}
              className="flex items-center justify-between px-4 py-3"
            >
              <div>
                <p className="text-sm font-medium text-gray-900">{nilai.mataPelajaran}</p>
                <p className="text-xs text-gray-400 capitalize">{nilai.jenis}</p>
              </div>
              <NilaiWarna nilai={nilai.nilai} />
            </div>
          ))}
        </div>

        {/* Rata-rata */}
        <div className="flex items-center justify-between px-4 py-3 bg-gray-50 border-t-2 border-gray-100">
          <p className="text-sm font-semibold text-gray-700">Rata-rata</p>
          <span
            className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-bold ${
              rataRata >= 85
                ? 'text-emerald-600 bg-emerald-50'
                : rataRata >= 70
                  ? 'text-yellow-600 bg-yellow-50'
                  : 'text-red-600 bg-red-50'
            }`}
          >
            {rataRata}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
