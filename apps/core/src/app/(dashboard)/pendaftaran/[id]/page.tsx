'use client';

import { useParams } from 'next/navigation';
import PendaftaranDetail from '@/features/pendaftaran/ui/pendaftaran-detail';

export default function PendaftaranByIdPage() {
  const params = useParams();
  const id = params.id as string;

  return <PendaftaranDetail id={id} />;
}
