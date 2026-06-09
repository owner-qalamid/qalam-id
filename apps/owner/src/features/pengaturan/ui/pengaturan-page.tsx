'use client';

import { Card, CardHeader, CardTitle, CardContent, Button } from '@qalam/ui';
import {
  Building2,
  Users,
  GraduationCap,
  BookOpen,
  LayoutGrid,
  ClipboardList,
  Settings,
  RefreshCw,
  Download,
  Activity,
  Info,
  Zap,
} from 'lucide-react';
import { useSystemStats } from '../logic/use-pengaturan';

/** Component kartu statistik individual */
function StatCard({
  icon,
  label,
  value,
  loading,
}: {
  icon: React.ReactNode;
  label: string;
  value: number | string;
  loading?: boolean;
}) {
  return (
    <Card className="flex-1 min-w-[160px]">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {label}
        </CardTitle>
        <div className="h-8 w-8 rounded-md bg-primary/10 p-1.5 text-primary">
          {icon}
        </div>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="h-8 w-16 bg-gray-200 rounded animate-pulse" />
        ) : (
          <div className="text-3xl font-bold">{value}</div>
        )}
      </CardContent>
    </Card>
  );
}

export function PengaturanPage() {
  const { data: stats, isLoading } = useSystemStats();

  return (
    <div className="space-y-8">
      {/* ── Header ── */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Pengaturan</h1>
        <p className="text-muted-foreground mt-1">
          Informasi sistem dan pengaturan platform Qalam.id
        </p>
      </div>

      {/* ── System Health ── */}
      <section>
        <div className="flex items-center gap-2 mb-4">
          <Activity className="h-5 w-5 text-primary" />
          <h2 className="text-xl font-semibold">Kesehatan Sistem</h2>
        </div>
        <div className="flex flex-wrap gap-4">
          <StatCard
            icon={<Building2 className="h-full w-full" />}
            label="Total Lembaga"
            value={stats?.totalLembaga ?? 0}
            loading={isLoading}
          />
          <StatCard
            icon={<Users className="h-full w-full" />}
            label="Total Pengguna"
            value={stats?.totalUsers ?? 0}
            loading={isLoading}
          />
          <StatCard
            icon={<GraduationCap className="h-full w-full" />}
            label="Siswa"
            value={stats?.totalSiswa ?? 0}
            loading={isLoading}
          />
          <StatCard
            icon={<BookOpen className="h-full w-full" />}
            label="Guru"
            value={stats?.totalGuru ?? 0}
            loading={isLoading}
          />
          <StatCard
            icon={<LayoutGrid className="h-full w-full" />}
            label="Kelas"
            value={stats?.totalKelas ?? 0}
            loading={isLoading}
          />
          <StatCard
            icon={<Building2 className="h-full w-full" />}
            label="Unit"
            value={stats?.totalUnit ?? 0}
            loading={isLoading}
          />
          <StatCard
            icon={<ClipboardList className="h-full w-full" />}
            label="Pendaftaran"
            value={stats?.totalPendaftaran ?? 0}
            loading={isLoading}
          />
        </div>
      </section>

      {/* ── Platform Info ── */}
      <section>
        <div className="flex items-center gap-2 mb-4">
          <Info className="h-5 w-5 text-primary" />
          <h2 className="text-xl font-semibold">Informasi Platform</h2>
        </div>
        <Card className="max-w-xl">
          <CardContent className="p-6 space-y-4">
            <div className="flex items-center justify-between border-b pb-2">
              <span className="text-sm text-muted-foreground">Versi</span>
              <span className="text-sm font-medium">0.1.0</span>
            </div>
            <div className="flex items-center justify-between border-b pb-2">
              <span className="text-sm text-muted-foreground">Terakhir Diperbarui</span>
              <span className="text-sm font-medium">Juni 2026</span>
            </div>
            <div className="flex items-center justify-between border-b pb-2">
              <span className="text-sm text-muted-foreground">Lingkungan</span>
              <span className="inline-flex items-center rounded-full bg-yellow-100 px-2.5 py-0.5 text-xs font-medium text-yellow-800">
                Development
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Nama Platform</span>
              <span className="text-sm font-medium">Qalam.id</span>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* ── Quick Actions ── */}
      <section>
        <div className="flex items-center gap-2 mb-4">
          <Zap className="h-5 w-5 text-primary" />
          <h2 className="text-xl font-semibold">Aksi Cepat</h2>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button variant="outline" disabled>
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh Data
          </Button>
          <Button variant="outline" disabled>
            <Download className="h-4 w-4 mr-2" />
            Ekspor Laporan
          </Button>
          <Button variant="outline" disabled>
            <Settings className="h-4 w-4 mr-2" />
            Konfigurasi Sistem
          </Button>
        </div>
        <p className="text-xs text-muted-foreground mt-2">
          Aksi cepat belum tersedia — dalam pengembangan.
        </p>
      </section>
    </div>
  );
}
