'use client';

import { useState } from 'react';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@qalam/ui';
import { useBroadcastList, usePengumumanList } from '@/features/broadcast/logic/use-broadcast';
import { useTenant } from '@/lib/tenant-context';
import BroadcastList from '@/features/broadcast/ui/broadcast-list';
import PengumumanList from '@/features/broadcast/ui/pengumuman-list';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function BroadcastPage() {
  const { units } = useTenant();
  const [activeTab, setActiveTab] = useState('broadcast');

  const unitId = units?.[0]?.id;

  const { data: broadcasts, isLoading: broadcastLoading } = useBroadcastList(unitId);
  const { data: pengumuman, isLoading: pengumumanLoading } = usePengumumanList(unitId);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-4">
        <div className="flex items-center gap-3">
          <Link href="/" className="text-gray-500 hover:text-gray-700">
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <h1 className="text-xl font-bold text-gray-900">Informasi</h1>
        </div>
      </div>

      <div className="max-w-lg mx-auto px-4 py-6">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="w-full mb-6">
            <TabsTrigger value="broadcast" className="flex-1">
              Broadcast
            </TabsTrigger>
            <TabsTrigger value="pengumuman" className="flex-1">
              Pengumuman
            </TabsTrigger>
          </TabsList>

          <TabsContent value="broadcast">
            <BroadcastList
              broadcasts={broadcasts ?? []}
              isLoading={broadcastLoading}
            />
          </TabsContent>

          <TabsContent value="pengumuman">
            <PengumumanList
              pengumuman={pengumuman ?? []}
              isLoading={pengumumanLoading}
            />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
