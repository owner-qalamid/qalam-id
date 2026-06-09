'use client';

import { Card, CardContent, CardHeader, CardTitle, Button, Badge } from '@qalam/ui';
import { FileText, Download, ExternalLink } from 'lucide-react';
import { useAnakRaport } from '../logic/use-anak';

interface AnakRaportSectionProps {
  siswaId: string;
}

export default function AnakRaportSection({ siswaId }: AnakRaportSectionProps) {
  const { data: raportList, isLoading } = useAnakRaport(siswaId);

  if (isLoading) {
    return (
      <Card>
        <CardContent className="p-4 space-y-3 animate-pulse">
          {[1, 2].map((i) => (
            <div key={i} className="flex items-center gap-3 p-3 bg-gray-100 rounded-lg">
              <div className="w-10 h-10 bg-gray-200 rounded" />
              <div className="flex-1">
                <div className="h-4 bg-gray-200 rounded w-1/3" />
                <div className="h-3 bg-gray-200 rounded w-1/4 mt-1" />
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    );
  }

  if (!raportList || raportList.length === 0) {
    return (
      <Card>
        <CardContent className="p-8 text-center text-gray-500">
          <FileText className="w-12 h-12 mx-auto mb-3 text-gray-300" />
          <p>Belum ada raport yang tersedia.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-base">Raport</CardTitle>
      </CardHeader>
      <CardContent className="p-4 pt-0 space-y-3">
        {raportList.map((raport) => (
          <div
            key={raport.id}
            className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center">
                <FileText className="w-5 h-5 text-emerald-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">
                  Raport Semester {raport.semester}
                </p>
                {raport.catatan && (
                  <p className="text-xs text-gray-500 mt-0.5 line-clamp-1">{raport.catatan}</p>
                )}
              </div>
            </div>

            <div className="flex gap-2">
              {raport.fileUrl ? (
                <>
                  <a
                    href={raport.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button variant="outline" size="sm" className="gap-1">
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Lihat</span>
                    </Button>
                  </a>
                  <a
                    href={raport.fileUrl}
                    download
                  >
                    <Button variant="default" size="sm" className="gap-1">
                      <Download className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Unduh</span>
                    </Button>
                  </a>
                </>
              ) : (
                <Badge variant="outline" className="text-gray-400">
                  Belum ada file
                </Badge>
              )}
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
