'use client';

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent, Badge } from '@qalam/ui';
import { formatDate } from '@qalam/utils';
import type { BroadcastWithUnit } from '../data/broadcast.types';
import { ChevronDown, ChevronUp, Megaphone } from 'lucide-react';

interface BroadcastListProps {
  broadcasts: BroadcastWithUnit[];
  isLoading: boolean;
}

export default function BroadcastList({ broadcasts, isLoading }: BroadcastListProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Megaphone className="h-5 w-5" />
            Broadcast
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[1, 2].map((i) => (
              <div key={i} className="animate-pulse h-24 bg-gray-100 rounded-lg" />
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!broadcasts || broadcasts.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Megaphone className="h-5 w-5" />
            Broadcast
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-500 text-center py-8">
            Belum ada broadcast terbaru.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Megaphone className="h-5 w-5 text-emerald-600" />
          Broadcast ({broadcasts.length})
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {broadcasts.map((b) => {
            const isExpanded = expandedId === b.id;

            return (
              <div
                key={b.id}
                className="border border-gray-200 rounded-lg p-4 hover:border-gray-300 transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-gray-900 truncate">
                      {b.judul}
                    </h3>
                    <p className="text-xs text-gray-400 mt-1">
                      {formatDate(b.createdAt)}
                    </p>
                    {b.unit && (
                      <Badge className="mt-1 text-xs bg-blue-50 text-blue-700 border-blue-200">
                        {b.unit.nama}
                      </Badge>
                    )}
                  </div>
                  <button
                    onClick={() => setExpandedId(isExpanded ? null : b.id)}
                    className="text-gray-400 hover:text-gray-600 p-1 ml-2 shrink-0"
                  >
                    {isExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                  </button>
                </div>
                <div className="mt-2">
                  <p className="text-sm text-gray-600">
                    {isExpanded
                      ? b.isi
                      : b.isi.length > 100
                        ? b.isi.slice(0, 100) + '...'
                        : b.isi}
                  </p>
                  {!isExpanded && b.isi.length > 100 && (
                    <button
                      onClick={() => setExpandedId(b.id)}
                      className="text-emerald-600 text-sm mt-1 hover:underline"
                    >
                      Baca selengkapnya
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
