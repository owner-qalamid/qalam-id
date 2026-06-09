'use client';

import { Card, CardContent, Button, cn } from '@qalam/ui';
import { useTenant } from '@/lib/tenant-context';
import type { LaporanFilterParams } from '../data/laporan.types';

interface LaporanFilterProps {
  params: LaporanFilterParams;
  onChange: (params: LaporanFilterParams) => void;
  showKelasFilter?: boolean;
}

export default function LaporanFilter({
  params,
  onChange,
  showKelasFilter = false,
}: LaporanFilterProps) {
  const { units } = useTenant();

  const update = (key: keyof LaporanFilterParams, value: string | undefined) => {
    onChange({ ...params, [key]: value || undefined });
  };

  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex flex-wrap items-end gap-3">
          {/* Unit Filter */}
          <div className="min-w-[160px] flex-1">
            <label className="mb-1 block text-xs font-medium text-gray-500">
              Unit
            </label>
            <select
              value={params.unitId || ''}
              onChange={(e) => update('unitId', e.target.value)}
              className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
            >
              <option value="">Semua Unit</option>
              {units.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.nama}
                </option>
              ))}
            </select>
          </div>

          {/* Kelas Filter */}
          {showKelasFilter && (
            <div className="min-w-[140px] flex-1">
              <label className="mb-1 block text-xs font-medium text-gray-500">
                Kelas
              </label>
              <input
                type="text"
                placeholder="Filter kelas..."
                value={params.kelasId || ''}
                onChange={(e) => update('kelasId', e.target.value)}
                className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
              />
            </div>
          )}

          {/* Tanggal Mulai */}
          <div className="min-w-[130px] flex-1">
            <label className="mb-1 block text-xs font-medium text-gray-500">
              Tanggal Mulai
            </label>
            <input
              type="date"
              value={params.tanggalMulai || ''}
              onChange={(e) => update('tanggalMulai', e.target.value)}
              className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
            />
          </div>

          {/* Tanggal Selesai */}
          <div className="min-w-[130px] flex-1">
            <label className="mb-1 block text-xs font-medium text-gray-500">
              Tanggal Selesai
            </label>
            <input
              type="date"
              value={params.tanggalSelesai || ''}
              onChange={(e) => update('tanggalSelesai', e.target.value)}
              className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
            />
          </div>

          {/* Status filter for keuangan */}
          <div className="min-w-[120px] flex-1">
            <label className="mb-1 block text-xs font-medium text-gray-500">
              Status
            </label>
            <select
              value={params.status || ''}
              onChange={(e) => update('status', e.target.value)}
              className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm text-gray-900 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
            >
              <option value="">Semua</option>
              <option value="lunas">Lunas</option>
              <option value="belum_lunas">Belum Lunas</option>
              <option value="sebagian">Sebagian</option>
              <option value="aktif">Aktif</option>
              <option value="lulus">Lulus</option>
              <option value="alumni">Alumni</option>
            </select>
          </div>

          {/* Reset */}
          <div>
            <button
              onClick={() => onChange({})}
              className="rounded-lg border border-gray-200 px-3 py-2 text-xs text-gray-500 transition-colors hover:bg-gray-50"
            >
              Reset
            </button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
