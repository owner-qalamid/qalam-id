'use client';

import { useState } from 'react';
import { cn } from '@qalam/ui';
import { useTenant } from '@/lib/tenant-context';
import {
  useLaporanSiswa,
  useLaporanGuru,
  useLaporanAbsensi,
  useLaporanKeuangan,
} from '../logic/use-laporan';
import type { LaporanJenis, LaporanFilterParams } from '../data/laporan.types';
import LaporanFilter from './laporan-filter';
import LaporanTable from './laporan-table';
import type { RowData } from './laporan-table';

const TAB_LIST: { key: LaporanJenis; label: string }[] = [
  { key: 'siswa', label: 'Siswa' },
  { key: 'guru', label: 'Guru' },
  { key: 'absensi', label: 'Absensi' },
  { key: 'keuangan', label: 'Keuangan' },
];

export default function LaporanList() {
  const [tabAktif, setTabAktif] = useState<LaporanJenis>('siswa');
  const [params, setParams] = useState<LaporanFilterParams>({});
  const { lembagaId } = useTenant();

  const { data: dataSiswa, isLoading: loadingSiswa } = useLaporanSiswa(
    params.unitId,
    params,
  );
  const { data: dataGuru, isLoading: loadingGuru } = useLaporanGuru(
    params.unitId,
  );
  const { data: dataAbsensi, isLoading: loadingAbsensi } = useLaporanAbsensi(
    params.unitId,
    params,
  );
  const { data: dataKeuangan, isLoading: loadingKeuangan } = useLaporanKeuangan(
    params.unitId,
    params,
  );

  const getTableProps = () => {
    switch (tabAktif) {
      case 'siswa':
        return {
          title: 'Data Siswa',
          data: dataSiswa as unknown as RowData[],
          loading: loadingSiswa,
          filename: `laporan-siswa-${new Date().toISOString().split('T')[0]}`,
          columns: [
            { key: 'nama', label: 'Nama' },
            { key: 'nis', label: 'NIS' },
            { key: 'kelas', label: 'Kelas' },
            { key: 'status', label: 'Status' },
            { key: 'unit', label: 'Unit' },
          ],
        };
      case 'guru':
        return {
          title: 'Data Guru',
          data: dataGuru as unknown as RowData[],
          loading: loadingGuru,
          filename: `laporan-guru-${new Date().toISOString().split('T')[0]}`,
          columns: [
            { key: 'nama', label: 'Nama' },
            { key: 'nip', label: 'NIP' },
            { key: 'unit', label: 'Unit' },
            { key: 'status', label: 'Status' },
          ],
        };
      case 'absensi':
        return {
          title: 'Data Absensi',
          data: dataAbsensi as unknown as RowData[],
          loading: loadingAbsensi,
          filename: `laporan-absensi-${new Date().toISOString().split('T')[0]}`,
          columns: [
            { key: 'siswaNama', label: 'Nama Siswa' },
            { key: 'kelas', label: 'Kelas' },
            { key: 'tanggal', label: 'Tanggal' },
            { key: 'status', label: 'Status' },
            { key: 'keterangan', label: 'Keterangan' },
          ],
        };
      case 'keuangan':
        return {
          title: 'Data Keuangan (Tagihan)',
          data: dataKeuangan as unknown as RowData[],
          loading: loadingKeuangan,
          filename: `laporan-keuangan-${new Date().toISOString().split('T')[0]}`,
          columns: [
            { key: 'siswaNama', label: 'Nama Siswa' },
            { key: 'bulan', label: 'Bulan' },
            { key: 'tahun', label: 'Tahun' },
            { key: 'jumlah', label: 'Jumlah' },
            { key: 'status', label: 'Status' },
            { key: 'tanggalBayar', label: 'Tgl Bayar' },
          ],
        };
    }
  };

  const showKelasFilter = tabAktif === 'absensi';
  const tableProps = getTableProps();

  return (
    <div className="space-y-4">
      {/* Tabs */}
      <div className="flex gap-1 rounded-lg border border-gray-200 bg-gray-50 p-1">
        {TAB_LIST.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setTabAktif(tab.key)}
            className={cn(
              'flex-1 rounded-md px-3 py-2 text-sm font-medium transition-colors',
              tabAktif === tab.key
                ? 'bg-teal-600 text-white shadow-sm'
                : 'text-gray-600 hover:text-gray-900',
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Filter */}
      <LaporanFilter
        params={params}
        onChange={setParams}
        showKelasFilter={showKelasFilter}
      />

      {/* Table */}
      <LaporanTable
        title={tableProps.title}
        data={tableProps.data}
        loading={tableProps.loading}
        columns={tableProps.columns}
        filename={tableProps.filename}
      />
    </div>
  );
}
