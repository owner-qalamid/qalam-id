'use client';

import { useParams } from 'next/navigation';
import OrtuDetail from '@/features/ortu/ui/ortu-detail';

export default function OrtuByIdPage() {
  const params = useParams();
  const id = params.id as string;

  return <OrtuDetail id={id} />;
}
