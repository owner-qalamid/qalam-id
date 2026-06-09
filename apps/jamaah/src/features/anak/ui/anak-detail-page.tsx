'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, Tabs, TabsList, TabsTrigger, TabsContent, Badge, Button } from '@qalam/ui';
import { ArrowLeft, BookOpen, Calendar, FileText } from 'lucide-react';
import { useAnakById, useAnakStats } from '../logic/use-anak';
import { FotoInisial } from './anak-list';
import AnakNilaiSection from './anak-nilai-section';
import AnakAbsensiSection from './anak-absensi-section';
import AnakRaportSection from './anak-raport-section';

const SEMESTER_OPTIONS = [
  { value: '1', label: 'Semester 1' },
  { value: '2', label: 'Semester 2' },
];

export default function AnakDetailPage() {
  const params = useParams();
  const router = useRouter();
  const siswaId = params?.id as string;

  const [activeTab, setActiveTab] = useState('nilai');
  const [semester, setSemester] = useState('1');

  const { data: anak, isLoading: loadingAnak } = useAnakById(siswaId);
  const { data: stats } = useAnakStats(siswaId);

  if (loadingAnak) {
    return (
      <div className="p-4 space-y-4 animate-pulse">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 bg-gray-200 rounded-full" />
          <div className="h-6 bg-gray-200 rounded w-1/3" />
        </div>
        <div className="h-32 bg-gray-100 rounded-lg" />
        <div className="h-48 bg-gray-100 rounded-lg" />
      </div>
    );
  }

  if (!anak) {
    return (
      <div className="p-4 text-center text-gray-500">
        <p className="text-lg">Data anak tidak ditemukan</p>
        <Button variant="outline" className="mt-4" onClick={() => router.push('/anak')}>
          Kembali
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="flex items-center gap-3 p-4">
          <button onClick={() => router.back()} className="p-1 hover:bg-gray-100 rounded-full">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-3 flex-1">
            {anak.fotoUrl ? (
              <img src={anak.fotoUrl} alt={anak.nama} className="w-12 h-12 rounded-full object-cover" />
            ) : (
              <FotoInisial nama={anak.nama} size="md" />
            )}
            <div>
              <h1 className="text-lg font-bold text-gray-900">{anak.nama}</h1>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                {anak.nis && <span>NIS: {anak.nis}</span>}
                {anak.kelas && (
                  <>
                    <span className="text-gray-300">|</span>
                    <span>{anak.kelas.nama}</span>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      {stats && (
        <div className="grid grid-cols-2 gap-3 p-4">
          <Card>
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold text-emerald-600">
                {stats.rataRataNilai !== null ? stats.rataRataNilai : '—'}
              </p>
              <p className="text-xs text-gray-500 mt-1">Rata-rata Nilai</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <p className="text-2xl font-bold text-blue-600">{stats.persentaseKehadiran}%</p>
              <p className="text-xs text-gray-500 mt-1">Kehadiran</p>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Semester Selector */}
      <div className="px-4 pb-2">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-gray-600">Semester:</span>
          <div className="flex gap-1">
            {SEMESTER_OPTIONS.map((s) => (
              <button
                key={s.value}
                onClick={() => setSemester(s.value)}
                className={`px-3 py-1 text-sm rounded-full transition-colors ${
                  semester === s.value
                    ? 'bg-emerald-600 text-white'
                    : 'bg-white text-gray-600 border hover:bg-gray-50'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="px-4 pb-4">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="w-full">
            <TabsTrigger value="nilai" className="flex-1">
              <BookOpen className="w-4 h-4 mr-1" />
              Nilai
            </TabsTrigger>
            <TabsTrigger value="absensi" className="flex-1">
              <Calendar className="w-4 h-4 mr-1" />
              Absensi
            </TabsTrigger>
            <TabsTrigger value="raport" className="flex-1">
              <FileText className="w-4 h-4 mr-1" />
              Raport
            </TabsTrigger>
          </TabsList>

          <TabsContent value="nilai">
            <AnakNilaiSection siswaId={siswaId} semester={semester} />
          </TabsContent>
          <TabsContent value="absensi">
            <AnakAbsensiSection siswaId={siswaId} semester={semester} />
          </TabsContent>
          <TabsContent value="raport">
            <AnakRaportSection siswaId={siswaId} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
