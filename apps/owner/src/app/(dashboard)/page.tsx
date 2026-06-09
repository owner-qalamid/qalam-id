'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/lib/auth-context';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  Badge,
  Button,
} from '@qalam/ui';
import {
  Building2,
  Users,
  GraduationCap,
  TrendingUp,
  ArrowRight,
  Layers,
  Plus,
  Search,
  Settings,
  Loader2,
} from 'lucide-react';
import Link from 'next/link';
import { createBrowserClient } from '@qalam/auth';
import { Toaster, toast } from 'sonner';

interface LembagaRow {
  id: string;
  nama: string;
  tier: string;
  createdAt: string;
}

interface Stats {
  totalLembaga: number;
  totalPengguna: number;
  totalSiswa: number;
  lembagaPerTier: { tier: string; count: number }[];
  lembagaTerbaru: LembagaRow[];
}

const initialStats: Stats = {
  totalLembaga: 0,
  totalPengguna: 0,
  totalSiswa: 0,
  lembagaPerTier: [],
  lembagaTerbaru: [],
};

export default function DashboardPage() {
  const { user } = useAuth();
  const [stats, setStats] = useState<Stats>(initialStats);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const supabase = createBrowserClient();

        const [lembagaRes, penggunaRes, siswaRes, recentRes] =
          await Promise.all([
            supabase.from('lembaga').select('tier'),
            supabase.from('user').select('id', { count: 'exact', head: true }),
            supabase
              .from('siswa')
              .select('id', { count: 'exact', head: true }),
            supabase
              .from('lembaga')
              .select('id, nama, tier, created_at')
              .order('created_at', { ascending: false })
              .limit(5),
          ]);

        // Count per tier
        const tierCounts: Record<string, number> = {};
        if (lembagaRes.data) {
          for (const l of lembagaRes.data) {
            const t = (l as { tier: string }).tier || 'starter';
            tierCounts[t] = (tierCounts[t] || 0) + 1;
          }
        }

        setStats({
          totalLembaga: lembagaRes.data?.length ?? 0,
          totalPengguna: penggunaRes.count ?? 0,
          totalSiswa: siswaRes.count ?? 0,
          lembagaPerTier: Object.entries(tierCounts).map(([tier, count]) => ({
            tier,
            count,
          })),
          lembagaTerbaru: (recentRes.data ?? []) as unknown as LembagaRow[],
        });
      } catch (err) {
        console.error('Gagal memuat statistik:', err);
        toast.error('Gagal memuat data dashboard.');
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  const tierBadge = (tier: string) => {
    const variant =
      tier === 'premium'
        ? 'default'
        : tier === 'starter'
          ? 'secondary'
          : 'outline';
    return (
      <Badge variant={variant as 'default' | 'secondary' | 'outline'}>
        {tier}
      </Badge>
    );
  };

  if (loading) {
    return (
      <div className="flex h-96 items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <>
      <Toaster position="top-right" richColors closeButton theme="dark" />

      {/* Welcome */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-foreground">
          Selamat datang,{' '}
          {user?.user_metadata?.nama || user?.email?.split('@')[0] || 'Owner'}
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Ringkasan platform Qalam.id
        </p>
      </div>

      {/* Stat cards */}
      <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Lembaga
            </CardTitle>
            <Building2 className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-foreground">
              {stats.totalLembaga}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Pengguna
            </CardTitle>
            <Users className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-foreground">
              {stats.totalPengguna}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Siswa
            </CardTitle>
            <GraduationCap className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-foreground">
              {stats.totalSiswa}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Tier
            </CardTitle>
            <TrendingUp className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            {stats.lembagaPerTier.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {stats.lembagaPerTier.map((t) => (
                  <div key={t.tier} className="flex items-center gap-1">
                    {tierBadge(t.tier)}
                    <span className="text-sm text-muted-foreground">
                      {t.count}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">—</p>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Two-column layout */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Recent lembaga */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Lembaga Terbaru</CardTitle>
                <CardDescription>
                  5 lembaga terakhir yang terdaftar
                </CardDescription>
              </div>
              <Link href="/dashboard/lembaga">
                <Button variant="ghost" size="sm">
                  Lihat Semua
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </CardHeader>
            <CardContent>
              {stats.lembagaTerbaru.length === 0 ? (
                <p className="py-8 text-center text-sm text-muted-foreground">
                  Belum ada lembaga terdaftar.
                </p>
              ) : (
                <div className="divide-y divide-border">
                  {stats.lembagaTerbaru.map((l) => (
                    <div
                      key={l.id}
                      className="flex items-center justify-between py-3"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted">
                          <Building2 className="h-4 w-4 text-muted-foreground" />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-foreground">
                            {l.nama}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {new Date(l.createdAt).toLocaleDateString('id-ID', {
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric',
                            })}
                          </p>
                        </div>
                      </div>
                      {tierBadge(l.tier)}
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Quick actions */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle>Aksi Cepat</CardTitle>
              <CardDescription>
                Tindakan umum untuk mengelola platform
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <Link href="/dashboard/lembaga">
                <Button variant="outline" className="w-full justify-start">
                  <Building2 className="mr-2 h-4 w-4" />
                  Kelola Lembaga
                </Button>
              </Link>
              <Link href="/dashboard/pengguna">
                <Button variant="outline" className="w-full justify-start">
                  <Users className="mr-2 h-4 w-4" />
                  Kelola Pengguna
                </Button>
              </Link>
              <Link href="/dashboard/lembaga">
                <Button variant="outline" className="w-full justify-start">
                  <Plus className="mr-2 h-4 w-4" />
                  Tambah Lembaga
                </Button>
              </Link>
              <Link href="/dashboard/pengaturan">
                <Button variant="outline" className="w-full justify-start">
                  <Settings className="mr-2 h-4 w-4" />
                  Pengaturan Platform
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
