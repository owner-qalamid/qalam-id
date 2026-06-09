'use client';

import { useState } from 'react';
import { Card, CardContent, Button, Badge } from '@qalam/ui';
import { BookOpen, Calendar, DollarSign, FileText, RefreshCw } from 'lucide-react';
import { useSiswaProfile, useSiswaKelas, useSiswaNilai, useSiswaAbsensi, useSiswaTagihan, useSiswaRaport } from '../logic/use-dashboard-siswa';
import type { Semester } from '../data/dashboard.types';
import SiswaProfileCard from './siswa-profile-card';
import SiswaNilaiTable from './siswa-nilai-table';
import SiswaAbsensiTable from './siswa-absensi-table';
import SiswaTagihanCard from './siswa-tagihan-card';
import SiswaRaportList from './siswa-raport-list';

interface DashboardSiswaPageProps {
  siswaId: string;
  isAdminView?: boolean;
}

export default function DashboardSiswaPage({
  siswaId,
  isAdminView = false,
}: DashboardSiswaPageProps) {
  const [semester, setSemester] = useState<Semester>(1);

  const { data: profile, isLoading: profileLoading } = useSiswaProfile(siswaId);
  const { data: kelas, isLoading: kelasLoading } = useSiswaKelas(siswaId);
  const { data: nilai, isLoading: nilaiLoading, refetch: refetchNilai } = useSiswaNilai(siswaId, semester);
  const { data: absensi, isLoading: absensiLoading, refetch: refetchAbsensi } = useSiswaAbsensi(siswaId, semester);
  const { data: tagihan, isLoading: tagihanLoading, refetch: refetchTagihan } = useSiswaTagihan(siswaId);
  const { data: raport, isLoading: raportLoading, refetch: refetchRaport } = useSiswaRaport(siswaId);

  const semesterOptions: Semester[] = [1, 2];

  if (!siswaId) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Card>
          <CardContent className="p-8 text-center">
            <p className="text-gray-500">Data siswa tidak tersedia</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Dashboard Siswa
          </h1>
          <p className="text-sm text-gray-500">
            {isAdminView
              ? 'Lihat data siswa (Admin/Guru)'
              : 'Lihat data pribadi Anda'}
          </p>
        </div>

        {/* Semester toggle */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-500">Semester:</span>
          <div className="flex rounded-lg border border-gray-200 bg-gray-50 p-0.5">
            {semesterOptions.map((s) => (
              <button
                key={s}
                onClick={() => setSemester(s)}
                className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                  semester === s
                    ? 'bg-teal-600 text-white shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
          <button
            onClick={() => {
              refetchNilai();
              refetchAbsensi();
              refetchTagihan();
              refetchRaport();
            }}
            className="rounded-md p-1.5 text-gray-400 hover:text-gray-600"
            title="Refresh data"
          >
            <RefreshCw className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Profile */}
      <SiswaProfileCard
        profile={profile}
        loading={profileLoading}
        kelas={kelas}
      />

      {/* Grid 2 kolom pada layar besar */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Nilai */}
        <div>
          <SiswaNilaiTable data={nilai} loading={nilaiLoading} />
        </div>

        {/* Absensi */}
        <div>
          <SiswaAbsensiTable data={absensi} loading={absensiLoading} />
        </div>

        {/* Tagihan */}
        <div>
          <SiswaTagihanCard data={tagihan} loading={tagihanLoading} />
        </div>

        {/* Raport */}
        <div>
          <SiswaRaportList data={raport} loading={raportLoading} />
        </div>
      </div>
    </div>
  );
}
