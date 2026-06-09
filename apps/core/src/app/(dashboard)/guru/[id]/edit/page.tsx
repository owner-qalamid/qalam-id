'use client';

import { useParams } from 'next/navigation';
import { useGuruById } from '@/features/guru/logic/use-guru';
import GuruForm from '@/features/guru/ui/guru-form';

export default function EditGuruPage() {
  const params = useParams();
  const id = params.id as string;
  const { data: guru, isLoading } = useGuruById(id);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-teal-500 border-t-transparent" />
      </div>
    );
  }

  if (!guru) {
    return (
      <div className="py-12 text-center">
        <p className="text-gray-500">Guru tidak ditemukan</p>
      </div>
    );
  }

  return <GuruForm guru={guru} isEdit />;
}
