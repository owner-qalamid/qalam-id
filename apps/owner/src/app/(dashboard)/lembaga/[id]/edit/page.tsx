'use client';

import { useParams, useRouter } from 'next/navigation';
import { LembagaForm } from '@/features/lembaga/ui/lembaga-form';
import { useLembagaById, useUpdateLembaga } from '@/features/lembaga/logic/use-lembaga';

export default function LembagaEditPage() {
  const params = useParams();
  const id = params.id as string;
  const router = useRouter();

  const { data: lembaga, isLoading } = useLembagaById(id);
  const updateMutation = useUpdateLembaga(id);

  const handleSubmit = (data: any) => {
    updateMutation.mutate(data, {
      onSuccess: () => {
        router.push(`/lembaga/${id}`);
      },
    });
  };

  if (isLoading) {
    return (
      <div className="py-6 max-w-2xl mx-auto">
        <div className="animate-pulse space-y-4">
          <div className="h-8 w-48 bg-gray-200 rounded" />
          <div className="h-64 w-full bg-gray-200 rounded" />
        </div>
      </div>
    );
  }

  return (
    <div className="py-6">
      <LembagaForm
        lembagaId={id}
        defaultValues={{
          nama: lembaga?.nama,
          subdomain: lembaga?.subdomain ?? undefined,
          alamat: lembaga?.alamat || '',
          kontak: {
            phone: (lembaga?.kontak as any)?.phone || '',
            email: (lembaga?.kontak as any)?.email || '',
            website: (lembaga?.kontak as any)?.website || '',
          },
        }}
        onSubmit={handleSubmit}
        isPending={updateMutation.isPending}
      />
    </div>
  );
}
