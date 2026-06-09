'use client';

import { useParams } from 'next/navigation';
import { useOrtuById } from '@/features/ortu/logic/use-ortu';
import OrtuForm from '@/features/ortu/ui/ortu-form';

export default function EditOrtuPage() {
  const params = useParams();
  const id = params.id as string;
  const { data: ortu, isLoading } = useOrtuById(id);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-teal-500 border-t-transparent" />
      </div>
    );
  }

  if (!ortu) {
    return (
      <div className="py-12 text-center">
        <p className="text-gray-500">Orang tua tidak ditemukan</p>
      </div>
    );
  }

  return (
    <OrtuForm
      ortu={ortu}
      isEdit
      linkedSiswa={ortu.anakList?.map((a) => ({
        siswaId: a.siswaId,
        nama: a.nama,
        hubungan: a.hubungan,
      })) || []}
    />
  );
}
