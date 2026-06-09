'use client';

import { useParams } from 'next/navigation';
import { PenggunaDetail } from '@/features/pengguna/ui/pengguna-detail';

export default function PenggunaDetailPage() {
  const params = useParams();
  const id = params.id as string;

  return (
    <div className="py-6">
      <PenggunaDetail id={id} />
    </div>
  );
}
