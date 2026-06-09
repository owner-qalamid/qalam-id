'use client';

import { useParams, useRouter } from 'next/navigation';
import { UnitForm } from '@/features/lembaga/ui/unit-form';
import { useCreateUnit } from '@/features/lembaga/logic/use-lembaga';

export default function UnitBaruPage() {
  const params = useParams();
  const id = params.id as string;
  const router = useRouter();

  const createMutation = useCreateUnit(id);

  const handleSubmit = (data: any) => {
    createMutation.mutate(data, {
      onSuccess: () => {
        router.push(`/lembaga/${id}`);
      },
    });
  };

  return (
    <div className="py-6">
      <UnitForm
        lembagaId={id}
        onSubmit={handleSubmit}
        isPending={createMutation.isPending}
      />
    </div>
  );
}
