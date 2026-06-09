'use client';

import { useParams } from 'next/navigation';
import { useSiswaById } from '@/features/siswa/logic/use-siswa';
import SiswaForm from '@/features/siswa/ui/siswa-form';

export default function EditSiswaPage() {
  const params = useParams();
  const id = params.id as string;
  const { data: siswa, isLoading } = useSiswaById(id);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-teal-500 border-t-transparent" />
      </div>
    );
  }

  if (!siswa) {
    return (
      <div className="py-12 text-center">
        <p className="text-gray-500">Siswa tidak ditemukan</p>
      </div>
    );
  }

  return <SiswaForm siswa={siswa} isEdit />;
}
