'use client';

import { Card, CardHeader, CardTitle } from '@qalam/ui';
import { Users } from 'lucide-react';
import AnakList from '@/features/anak/ui/anak-list';
import { useAnakList } from '@/features/anak/logic/use-anak';
import { useAuth } from '@/lib/auth-context';

export default function AnakPage() {
  const { user } = useAuth();
  const { data: anakList, isLoading } = useAnakList(user?.id);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="p-4">
          <h1 className="text-xl font-bold text-gray-900 flex items-center gap-2">
            <Users className="w-5 h-5 text-emerald-600" />
            Anak Saya
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            Pantau perkembangan belajar anak Anda
          </p>
        </div>
      </div>

      {/* Content */}
      <AnakList items={anakList ?? []} loading={isLoading} />
    </div>
  );
}
