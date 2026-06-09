'use client';

import { useParams } from 'next/navigation';
import GuruDetail from '@/features/guru/ui/guru-detail';

export default function GuruByIdPage() {
  const params = useParams();
  const id = params.id as string;

  return <GuruDetail id={id} />;
}
