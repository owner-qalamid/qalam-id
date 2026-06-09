'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/lib/auth-context';
import { useTenant } from '@/lib/tenant-context';
import { createBrowserClient } from '@qalam/auth';
import { Button, Card, CardContent, CardHeader, CardTitle } from '@qalam/ui';
import { formatCurrency } from '@qalam/utils';
import { Users, CreditCard, Heart, Bell } from 'lucide-react';

interface AnakCount {
  total: number;
}

interface TagihanPending {
  total: number;
  jumlah: number;
}

interface DonasiTerakhir {
  jumlah: number;
  tanggal: string;
}

interface Broadcast {
  id: string;
  judul: string;
  isi: string;
  createdAt: string;
}

export default function DashboardHome() {
  const router = useRouter();
  const { user } = useAuth();
  const { lembagaId } = useTenant();
  const supabase = createBrowserClient();

  const [anakCount, setAnakCount] = useState<AnakCount | null>(null);
  const [tagihanPending, setTagihanPending] = useState<TagihanPending | null>(
    null,
  );
  const [donasiTerakhir, setDonasiTerakhir] =
    useState<DonasiTerakhir | null>(null);
  const [broadcasts, setBroadcasts] = useState<Broadcast[]>([]);
  const [loading, setLoading] = useState(true);

  const userNama =
    user?.user_metadata?.nama || user?.email?.split('@')[0] || 'Pengguna';

  useEffect(() => {
    if (!user?.id || !lembagaId) return;

    const fetchDashboard = async () => {
      setLoading(true);
      try {
        // 1. Hitung jumlah anak (via ortu_siswa)
        const { count: anakTotal } = await supabase
          .from('ortu_siswa')
          .select('*', { count: 'exact', head: true })
          .eq('ortu_user_id', user.id);

        setAnakCount({ total: anakTotal ?? 0 });

        // 2. Tagihan pending — via anak-anak user
        const { data: anakSaya } = await supabase
          .from('ortu_siswa')
          .select('siswa_id')
          .eq('ortu_user_id', user.id);

        if (anakSaya && anakSaya.length > 0) {
          const siswaIds = anakSaya.map((a) => a.siswa_id);

          const { data: tagihanData } = await supabase
            .from('tagihan')
            .select('id, jumlah', { count: 'exact' })
            .in('siswa_id', siswaIds)
            .eq('status', 'pending');

          if (tagihanData) {
            const totalJumlah = tagihanData.reduce(
              (sum, t) => sum + Number(t.jumlah),
              0,
            );
            setTagihanPending({
              total: tagihanData.length,
              jumlah: totalJumlah,
            });
          }
        }

        // 3. Donasi terakhir user
        const { data: donasiData } = await supabase
          .from('donasi')
          .select('jumlah, tanggal')
          .eq('donatur_user_id', user.id)
          .order('tanggal', { ascending: false })
          .limit(1)
          .maybeSingle();

        if (donasiData) {
          setDonasiTerakhir({
            jumlah: Number(donasiData.jumlah),
            tanggal: donasiData.tanggal,
          });
        }

        // 4. Broadcast terbaru (top 3)
        const { data: broadcastData } = await supabase
          .from('broadcast')
          .select('id, judul, isi, created_at')
          .eq('lembaga_id', lembagaId)
          .order('created_at', { ascending: false })
          .limit(3);

        if (broadcastData) {
          setBroadcasts(
            broadcastData.map((b) => ({
              id: b.id,
              judul: b.judul,
              isi: b.isi,
              createdAt: b.created_at,
            })),
          );
        }
      } catch {
        // Silently handle — dashboard shows limited data
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, [user, lembagaId, supabase]);

  return (
    <div className="space-y-6 px-4 py-6">
      {/* Welcome */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Halo, {userNama.split(' ')[0]}! 👋
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Selamat datang di dashboard orang tua
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-3 gap-3">
        <Card className="border-0 bg-white shadow-sm">
          <CardContent className="flex flex-col items-center gap-1 p-4">
            <Users className="h-6 w-6 text-teal-600" />
            <span className="text-xl font-bold text-gray-900">
              {loading ? '-' : anakCount?.total ?? 0}
            </span>
            <span className="text-xs text-gray-500">Anak</span>
          </CardContent>
        </Card>

        <Card className="border-0 bg-white shadow-sm">
          <CardContent className="flex flex-col items-center gap-1 p-4">
            <CreditCard className="h-6 w-6 text-orange-500" />
            <span className="text-xl font-bold text-gray-900">
              {loading
                ? '-'
                : tagihanPending?.total
                  ? tagihanPending.total
                  : 0}
            </span>
            <span className="text-xs text-gray-500">Tagihan</span>
          </CardContent>
        </Card>

        <Card className="border-0 bg-white shadow-sm">
          <CardContent className="flex flex-col items-center gap-1 p-4">
            <Heart className="h-6 w-6 text-red-500" />
            <span className="text-xl font-bold text-gray-900">
              {loading
                ? '-'
                : donasiTerakhir
                  ? formatCurrency(donasiTerakhir.jumlah)
                  : 'Rp0'}
            </span>
            <span className="text-xs text-gray-500">Donasi</span>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="space-y-2">
        <h2 className="text-sm font-semibold text-gray-700">Aksi Cepat</h2>
        <div className="grid grid-cols-3 gap-3">
          <Button
            variant="outline"
            className="flex flex-col items-center gap-1 border-teal-200 py-4 text-teal-700 hover:bg-teal-50"
            onClick={() => router.push('/anak-saya')}
          >
            <Users className="h-5 w-5" />
            <span className="text-xs">Lihat Anak</span>
          </Button>

          <Button
            variant="outline"
            className="flex flex-col items-center gap-1 border-orange-200 py-4 text-orange-700 hover:bg-orange-50"
            onClick={() => router.push('/tagihan')}
          >
            <CreditCard className="h-5 w-5" />
            <span className="text-xs">Bayar Tagihan</span>
          </Button>

          <Button
            variant="outline"
            className="flex flex-col items-center gap-1 border-red-200 py-4 text-red-700 hover:bg-red-50"
            onClick={() => router.push('/donasi')}
          >
            <Heart className="h-5 w-5" />
            <span className="text-xs">Donasi</span>
          </Button>
        </div>
      </div>

      {/* Recent Broadcasts */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold text-gray-700">
            Pengumuman Terbaru
          </h2>
          <Link
            href="/pengumuman"
            className="text-xs font-medium text-teal-600 hover:text-teal-500"
          >
            Lihat Semua
          </Link>
        </div>

        {loading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="animate-pulse rounded-lg bg-white p-4 shadow-sm"
              >
                <div className="mb-2 h-4 w-3/4 rounded bg-gray-200" />
                <div className="h-3 w-full rounded bg-gray-100" />
              </div>
            ))}
          </div>
        ) : broadcasts.length > 0 ? (
          <div className="space-y-3">
            {broadcasts.map((bc) => (
              <Card key={bc.id} className="border-0 bg-white shadow-sm">
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <Bell className="mt-0.5 h-5 w-5 shrink-0 text-teal-600" />
                    <div>
                      <h3 className="text-sm font-medium text-gray-900">
                        {bc.judul}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-gray-500 line-clamp-2">
                        {bc.isi}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="rounded-lg bg-white p-6 text-center shadow-sm">
            <Bell className="mx-auto h-8 w-8 text-gray-300" />
            <p className="mt-2 text-sm text-gray-500">
              Belum ada pengumuman
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
