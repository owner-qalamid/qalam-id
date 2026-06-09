'use client';

import { use } from 'react';
import { DonasiDetail } from '@/features/donasi/ui/donasi-detail';

export default function DonasiDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);

  return <DonasiDetail id={id} />;
}
