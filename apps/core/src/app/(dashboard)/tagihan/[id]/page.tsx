'use client';

import { use } from 'react';
import { TagihanDetail } from '@/features/tagihan/ui/tagihan-detail';

export default function TagihanDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);

  return <TagihanDetail id={id} />;
}
