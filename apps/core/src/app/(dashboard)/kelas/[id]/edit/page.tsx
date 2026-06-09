'use client';

import { useParams } from 'next/navigation';
import { useKelasById } from '@/features/kelas/logic/use-kelas';
import KelasForm from '@/features/kelas/ui/kelas-form';

export default function EditKelasPage() {
  const params = useParams();
  const id = params.id as string;
  const { data: kelas, isLoading } = useKelasById(id);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-teal-500 border-t-transparent" />
      </div>
    );
  }

  if (!kelas) {
    return (
      <div className="py-12 text-center">
        <p className="text-gray-500">Kelas tidak ditemukan</p>
      </div>
    );
  }

  return <KelasForm kelas={kelas} isEdit />;
}
