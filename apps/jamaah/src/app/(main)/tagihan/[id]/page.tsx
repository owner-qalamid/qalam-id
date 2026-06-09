'use client';

import { useParams, useRouter } from 'next/navigation';
import TagihanDetail from '@/features/tagihan/ui/tagihan-detail';

export default function TagihanDetailRoute() {
  const params = useParams();
  const router = useRouter();
  const tagihanId = params?.id as string;

  return (
    <TagihanDetail
      tagihanId={tagihanId}
      onBack={() => router.push('/tagihan')}
    />
  );
}
