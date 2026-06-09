'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { createBrowserClient } from '@qalam/auth';
import { useAuth } from '@/lib/auth-context';
import DashboardSiswaPage from '@/features/dashboard-siswa/ui/dashboard-siswa-page';
import { Card, CardContent } from '@qalam/ui';
import { Loader2 } from 'lucide-react';

export default function SiswaDashboardRoute() {
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const supabase = createBrowserClient();
  const [siswaId, setSiswaId] = useState<string | null>(null);
  const [fetchingSiswa, setFetchingSiswa] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      router.push('/login');
      return;
    }

    const findSiswa = async () => {
      try {
        // Cari siswa berdasarkan user_id di tabel user_siswa
        const { data: userSiswa } = await supabase
          .from('user_siswa')
          .select('siswa_id')
          .eq('user_id', user.id)
          .maybeSingle();

        if (userSiswa?.siswa_id) {
          setSiswaId(userSiswa.siswa_id);
          return;
        }

        // Fallback: cari siswa dengan user_id langsung (jika ada kolom user_id)
        const { data: siswa } = await supabase
          .from('siswa')
          .select('id')
          .eq('user_id', user.id)
          .maybeSingle();

        if (siswa?.id) {
          setSiswaId(siswa.id);
          return;
        }

        setError(
          'Akun Anda tidak terhubung dengan data siswa. Silakan hubungi admin.',
        );
      } catch {
        setError('Gagal memuat data siswa');
      } finally {
        setFetchingSiswa(false);
      }
    };

    findSiswa();
  }, [user, authLoading, supabase, router]);

  if (authLoading || fetchingSiswa) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Card>
          <CardContent className="flex flex-col items-center gap-3 p-8">
            <Loader2 className="h-8 w-8 animate-spin text-teal-600" />
            <p className="text-sm text-gray-500">Memuat data siswa...</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Card>
          <CardContent className="p-8 text-center">
            <p className="text-gray-500">{error}</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return <DashboardSiswaPage siswaId={siswaId!} />;
}
