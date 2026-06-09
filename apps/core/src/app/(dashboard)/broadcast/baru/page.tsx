'use client';

import { useSearchParams } from 'next/navigation';
import { BroadcastForm } from '@/features/broadcast/ui/broadcast-form';
import { PengumumanForm } from '@/features/broadcast/ui/pengumuman-form';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@qalam/ui';

export default function BroadcastBaruPage() {
  const searchParams = useSearchParams();
  const defaultTab = searchParams.get('tab') || 'broadcast';

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Buat Baru</h1>
        <p className="mt-1 text-sm text-gray-500">
          Buat broadcast atau pengumuman baru
        </p>
      </div>

      <Tabs defaultValue={defaultTab}>
        <TabsList>
          <TabsTrigger value="broadcast">Broadcast</TabsTrigger>
          <TabsTrigger value="pengumuman">Pengumuman</TabsTrigger>
        </TabsList>
        <TabsContent value="broadcast" className="pt-4">
          <BroadcastForm />
        </TabsContent>
        <TabsContent value="pengumuman" className="pt-4">
          <PengumumanForm />
        </TabsContent>
      </Tabs>
    </div>
  );
}
