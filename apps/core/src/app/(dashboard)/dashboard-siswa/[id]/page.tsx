'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import DashboardSiswaPage from '@/features/dashboard-siswa/ui/dashboard-siswa-page';
import { Button } from '@qalam/ui';
import { ArrowLeft } from 'lucide-react';

export default function AdminSiswaDashboardRoute() {
  const params = useParams();
  const siswaId = typeof params.id === 'string' ? params.id : '';

  if (!siswaId) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <p className="text-gray-500">ID siswa tidak valid</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <Link href="/dashboard/siswa">
        <Button
          variant="ghost"
          size="sm"
          className="flex items-center gap-1.5 text-gray-500"
        >
          <ArrowLeft className="h-4 w-4" />
          Kembali ke Data Siswa
        </Button>
      </Link>
      <DashboardSiswaPage siswaId={siswaId} isAdminView />
    </div>
  );
}
