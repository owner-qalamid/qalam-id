'use client';

import { use } from 'react';
import { BroadcastDetail } from '@/features/broadcast/ui/broadcast-detail';

export default function BroadcastDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);

  return <BroadcastDetail id={id} />;
}
