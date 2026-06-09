'use client';

import { useRouter } from 'next/navigation';
import { LembagaForm } from '@/features/lembaga/ui/lembaga-form';
import { useCreateLembaga } from '@/features/lembaga/logic/use-lembaga';

export default function LembagaBaruPage() {
  const router = useRouter();
  const createMutation = useCreateLembaga();

  const handleSubmit = (data: any) => {
    createMutation.mutate(data, {
      onSuccess: (result: any) => {
        router.push(`/lembaga/${result.id}`);
      },
    });
  };

  return (
    <div className="py-6">
      <LembagaForm
        onSubmit={handleSubmit}
        isPending={createMutation.isPending}
      />
    </div>
  );
}
