'use client';

import { Card, CardHeader, CardTitle, CardContent, Button } from '@qalam/ui';
import { Download, Loader2 } from 'lucide-react';
import { generateCSV } from '../logic/laporan-export';

type RowData = Record<string, unknown>;
export type { RowData };

interface LaporanTableProps {
  title: string;
  data: RowData[] | null | undefined;
  loading?: boolean;
  columns: { key: string; label: string }[];
  filename: string;
  emptyMessage?: string;
}

export default function LaporanTable({
  title,
  data,
  loading,
  columns,
  filename,
  emptyMessage = 'Tidak ada data',
}: LaporanTableProps) {
  const handleExport = () => {
    if (!data || data.length === 0) return;
    const headers = columns.map((c) => c.label);
    generateCSV(data as RowData[], filename, headers);
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>{title}</CardTitle>
        {data && data.length > 0 && (
          <Button
            size="sm"
            onClick={handleExport}
            className="flex items-center gap-1.5 text-xs"
          >
            <Download className="h-3.5 w-3.5" />
            Export CSV
          </Button>
        )}
      </CardHeader>
      <CardContent className="p-0">
        {loading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-6 w-6 animate-spin text-teal-600" />
          </div>
        ) : !data || data.length === 0 ? (
          <div className="py-12 text-center text-sm text-gray-500">
            {emptyMessage}
          </div>
        ) : (
          <div className="max-h-[500px] overflow-auto">
            <table className="w-full text-left text-sm">
              <thead className="sticky top-0 bg-white">
                <tr className="border-b border-gray-200">
                  {columns.map((col) => (
                    <th
                      key={col.key}
                      className="whitespace-nowrap px-4 py-3 font-medium text-gray-500"
                    >
                      {col.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {data.map((row, idx) => (
                  <tr
                    key={idx}
                    className="transition-colors hover:bg-gray-50"
                  >
                    {columns.map((col) => (
                      <td
                        key={col.key}
                        className="whitespace-nowrap px-4 py-2.5 text-gray-900"
                      >
                        {String(row[col.key] ?? '-')}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {data && data.length > 0 && (
          <div className="border-t border-gray-100 px-4 py-2 text-xs text-gray-400">
            Total: {data.length} baris
          </div>
        )}
      </CardContent>
    </Card>
  );
}
