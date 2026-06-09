'use client';

import Link from 'next/link';
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  Button,
  Badge,
  cn,
} from '@qalam/ui';
import { FileText, Download, ExternalLink } from 'lucide-react';
import type { SiswaRaport } from '../data/dashboard.types';

interface SiswaRaportListProps {
  data: SiswaRaport[] | null | undefined;
  loading?: boolean;
}

export default function SiswaRaportList({
  data,
  loading,
}: SiswaRaportListProps) {
  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Raport</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="animate-pulse space-y-3">
            {[...Array(2)].map((_, i) => (
              <div key={i} className="h-16 rounded-lg bg-gray-100" />
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!data || data.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Raport</CardTitle>
        </CardHeader>
        <CardContent className="text-center text-sm text-gray-500">
          Belum ada raport tersedia
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Raport</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {data.map((r) => (
          <div
            key={r.id}
            className="flex items-center justify-between rounded-lg border border-gray-100 p-3 transition-colors hover:bg-gray-50"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-teal-50 text-teal-600">
                <FileText className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">
                  Raport Semester {r.semester}
                </p>
                {r.catatan && (
                  <p className="max-w-[200px] truncate text-xs text-gray-400">
                    {r.catatan}
                  </p>
                )}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Link
                href={r.fileUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button
                  variant="outline"
                  size="sm"
                  className="flex items-center gap-1.5 text-xs"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Lihat</span>
                </Button>
              </Link>
              <Link
                href={r.fileUrl}
                target="_blank"
                rel="noopener noreferrer"
                download
              >
                <Button
                  size="sm"
                  className="flex items-center gap-1.5 text-xs"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Unduh</span>
                </Button>
              </Link>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
