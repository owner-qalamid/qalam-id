'use client';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@qalam/ui';
import { BroadcastList } from '@/features/broadcast/ui/broadcast-list';
import { PengumumanList } from '@/features/broadcast/ui/pengumuman-list';
import Link from 'next/link';
import { Button } from '@qalam/ui';
import { Plus } from 'lucide-react';

export default function BroadcastPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Broadcast</h1>
          <p className="mt-1 text-sm text-gray-500">
            Kelola broadcast dan pengumuman
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Link href="/dashboard/broadcast/baru?tab=broadcast">
            <Button variant="outline" size="sm">
              <Plus className="mr-1 h-4 w-4" />
              Broadcast
            </Button>
          </Link>
          <Link href="/dashboard/broadcast/baru?tab=pengumuman">
            <Button size="sm">
              <Plus className="mr-1 h-4 w-4" />
              Pengumuman
            </Button>
          </Link>
        </div>
      </div>

      <Tabs defaultValue="broadcast">
        <TabsList>
          <TabsTrigger value="broadcast">Broadcast</TabsTrigger>
          <TabsTrigger value="pengumuman">Pengumuman</TabsTrigger>
        </TabsList>
        <TabsContent value="broadcast" className="pt-4">
          <BroadcastList />
        </TabsContent>
        <TabsContent value="pengumuman" className="pt-4">
          <PengumumanList />
        </TabsContent>
      </Tabs>
    </div>
  );
}
