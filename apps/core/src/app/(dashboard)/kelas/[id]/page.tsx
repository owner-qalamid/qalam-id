'use client';

import { useParams } from 'next/navigation';
import KelasDetail from '@/features/kelas/ui/kelas-detail';

export default function KelasByIdPage() {
  const params = useParams();
  const id = params.id as string;

  return <KelasDetail id={id} />;
}
