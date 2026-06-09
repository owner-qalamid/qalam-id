'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/lib/auth-context';
import { useTenant } from '@/lib/tenant-context';
import { createBrowserClient } from '@qalam/auth';
import { hasModule } from '@qalam/utils';

/** Safe wrapper — returns null instead of crashing on placeholder/missing Supabase URL */
function getClient() {
  try {
    const url = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
    if (!url || url.includes('placeholder')) return null;
    return createBrowserClient();
  } catch {
    return null;
  }
}
import {
  Users,
  GraduationCap,
  ClipboardCheck,
  UserCheck,
  UserPlus,
  FileText,
  DollarSign,
  Heart,
  Megaphone,
  BarChart3,
  ArrowRight,
} from 'lucide-react';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
  Button,
  cn,
} from '@qalam/ui';

interface DashboardCounts {
  totalSiswa: number;
  totalGuru: number;
  totalKelas: number;
  totalOrtu: number;
}

interface QuickAction {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  href: string;
  description: string;
  color: string;
  module: string;
}

export default function DashboardPage() {
  const { user } = useAuth();
  const { lembagaId, lembagaNama, tier } = useTenant();
  const [counts, setCounts] = useState<DashboardCounts>({
    totalSiswa: 0,
    totalGuru: 0,
    totalKelas: 0,
    totalOrtu: 0,
  });
  const [loading, setLoading] = useState(true);
  const currentTier = tier || 'starter';

  useEffect(() => {
    if (!lembagaId) return;

    const fetchCounts = async () => {
      const supabase = getClient();
      if (!supabase) {
        setLoading(false);
        return;
      }

      try {
        // Get units for this lembaga
        const { data: units } = await supabase
          .from('unit')
          .select('id')
          .eq('lembaga_id', lembagaId);

        if (!units || units.length === 0) {
          setLoading(false);
          return;
        }

        const unitIds = units.map((u) => u.id);

        const [
          { count: siswaCount },
          { count: guruCount },
          { count: kelasCount },
        ] = await Promise.all([
          supabase
            .from('siswa')
            .select('*', { count: 'exact', head: true })
            .in('unit_id', unitIds),
          supabase
            .from('guru')
            .select('*', { count: 'exact', head: true })
            .in('unit_id', unitIds),
          supabase
            .from('kelas')
            .select('*', { count: 'exact', head: true })
            .in('unit_id', unitIds),
        ]);

        // Count ortu: unique users linked via ortu_siswa where siswa belongs to this lembaga
        const { data: siswaData } = await supabase
          .from('siswa')
          .select('id')
          .in('unit_id', unitIds);

        const siswaIds = siswaData?.map((s) => s.id) || [];

        let ortuCount = 0;
        if (siswaIds.length > 0) {
          const { count: countOrtu } = await supabase
            .from('ortu_siswa')
            .select('*', { count: 'exact', head: true })
            .in('siswa_id', siswaIds);
          ortuCount = countOrtu || 0;
        }

        setCounts({
          totalSiswa: siswaCount || 0,
          totalGuru: guruCount || 0,
          totalKelas: kelasCount || 0,
          totalOrtu: ortuCount,
        });
      } catch {
        // Silent fail on counts
      } finally {
        setLoading(false);
      }
    };

    fetchCounts();
  }, [lembagaId]);

  const statCards = [
    {
      icon: Users,
      label: 'Total Siswa',
      value: counts.totalSiswa,
      color: 'bg-blue-50 text-blue-600',
    },
    {
      icon: GraduationCap,
      label: 'Total Guru',
      value: counts.totalGuru,
      color: 'bg-green-50 text-green-600',
    },
    {
      icon: ClipboardCheck,
      label: 'Total Kelas',
      value: counts.totalKelas,
      color: 'bg-purple-50 text-purple-600',
    },
    {
      icon: UserCheck,
      label: 'Total Orang Tua',
      value: counts.totalOrtu,
      color: 'bg-amber-50 text-amber-600',
    },
  ];

  const quickActions: QuickAction[] = [
    {
      icon: Users,
      label: 'Siswa',
      href: '/siswa',
      description: 'Kelola data siswa',
      color: 'border-blue-200 hover:bg-blue-50',
      module: 'siswa',
    },
    {
      icon: GraduationCap,
      label: 'Guru',
      href: '/guru',
      description: 'Kelola data guru',
      color: 'border-green-200 hover:bg-green-50',
      module: 'guru',
    },
    {
      icon: ClipboardCheck,
      label: 'Kelas',
      href: '/kelas',
      description: 'Atur kelas dan wali kelas',
      color: 'border-purple-200 hover:bg-purple-50',
      module: 'kelas',
    },
    {
      icon: UserCheck,
      label: 'Absensi',
      href: '/absensi',
      description: 'Catat kehadiran siswa',
      color: 'border-amber-200 hover:bg-amber-50',
      module: 'absensi',
    },
    {
      icon: UserPlus,
      label: 'Pendaftaran',
      href: '/pendaftaran',
      description: 'Pendaftaran siswa baru',
      color: 'border-pink-200 hover:bg-pink-50',
      module: 'pendaftaran',
    },
    {
      icon: DollarSign,
      label: 'Tagihan',
      href: '/tagihan',
      description: 'Kelola tagihan SPP',
      color: 'border-emerald-200 hover:bg-emerald-50',
      module: 'tagihan',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Selamat Datang{lembagaNama ? ` di ${lembagaNama}` : ''}
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          {user?.email ? `Masuk sebagai ${user.email}` : 'Dashboard utama'}
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {statCards.map((stat) => (
          <Card key={stat.label}>
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <div
                  className={cn(
                    'flex h-10 w-10 items-center justify-center rounded-lg',
                    stat.color,
                  )}
                >
                  <stat.icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs text-gray-500">{stat.label}</p>
                  <p className="text-xl font-bold text-gray-900">
                    {loading ? (
                      <span className="inline-block h-6 w-12 animate-pulse rounded bg-gray-200" />
                    ) : (
                      stat.value.toLocaleString('id-ID')
                    )}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="mb-3 text-lg font-semibold text-gray-900">
          Akses Cepat
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-2">
          {quickActions
            .filter(
              (action) =>
                action.module === 'dashboard' ||
                hasModule(currentTier, action.module),
            )
            .map((action) => (
              <Link key={action.href} href={action.href}>
                <Card
                  className={cn(
                    'cursor-pointer border-2 transition-colors',
                    action.color,
                  )}
                >
                  <CardContent className="flex items-center gap-3 p-4">
                    <action.icon className="h-8 w-8 shrink-0 text-gray-600" />
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">
                        {action.label}
                      </p>
                      <p className="text-xs text-gray-500">
                        {action.description}
                      </p>
                    </div>
                    <ArrowRight className="h-4 w-4 text-gray-400" />
                  </CardContent>
                </Card>
              </Link>
            ))}
        </div>
      </div>
    </div>
  );
}
