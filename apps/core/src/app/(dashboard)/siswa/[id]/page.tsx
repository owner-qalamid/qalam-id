'use client';

import { useParams } from 'next/navigation';
import SiswaDetail from '@/features/siswa/ui/siswa-detail';

export default function SiswaByIdPage() {
  const params = useParams();
  const id = params.id as string;

  return <SiswaDetail id={id} />;
}
