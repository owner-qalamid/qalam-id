'use client';

import { useParams } from 'next/navigation';
import { LembagaDetail } from '@/features/lembaga/ui/lembaga-detail';

export default function LembagaDetailPage() {
  const params = useParams();
  const id = params.id as string;

  return (
    <div className="py-6">
      <LembagaDetail id={id} />
    </div>
  );
}
