'use client';

import { useState, useEffect } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button, Input, Badge, Card } from '@qalam/ui';
import {
  absensiBulkSchema,
  type AbsensiBulkValues,
} from '../logic/absensi.schema';
import { useCreateBulkAbsensi } from '../logic/use-absensi';
import { useRouter } from 'next/navigation';
import {
  Loader2,
  Save,
  ArrowLeft,
  CheckCircle2,
  XCircle,
  BedDouble,
  HelpCircle,
} from 'lucide-react';
import Link from 'next/link';
// Perlu integrasi dengan useSiswaList untuk daftar siswa per kelas

interface SiswaEntry {
  siswaId: string;
  nama: string;
  status: 'hadir' | 'sakit' | 'izin' | 'alpha';
}

interface AbsensiBulkProps {
  kelasId?: string;
  siswaList?: { id: string; nama: string }[];
}

const statusOptions = [
  { value: 'hadir', label: 'Hadir', icon: CheckCircle2, color: 'text-green-600' },
  { value: 'sakit', label: 'Sakit', icon: BedDouble, color: 'text-red-600' },
  { value: 'izin', label: 'Izin', icon: HelpCircle, color: 'text-yellow-600' },
  { value: 'alpha', label: 'Alpha', icon: XCircle, color: 'text-gray-500' },
] as const;

const statusColors: Record<string, 'default' | 'secondary' | 'destructive' | 'outline'> = {
  hadir: 'default',
  sakit: 'destructive',
  izin: 'secondary',
  alpha: 'outline',
};

export default function AbsensiBulk({ kelasId: propKelasId, siswaList = [] }: AbsensiBulkProps) {
  const router = useRouter();
  const [kelasId, setKelasId] = useState(propKelasId || '');
  const createBulk = useCreateBulkAbsensi();

  const {
    register,
    handleSubmit,
    control,
    setValue,
    watch,
    formState: { errors },
  } = useForm<AbsensiBulkValues>({
    resolver: zodResolver(absensiBulkSchema),
    defaultValues: {
      kelasId: propKelasId || '',
      tanggal: new Date().toISOString().split('T')[0],
      entries: siswaList.map((s) => ({
        siswaId: s.id,
        status: 'hadir' as const,
      })),
    },
  });

  const { fields } = useFieldArray({
    control,
    name: 'entries',
  });

  // Sync entries when siswaList changes
  useEffect(() => {
    if (siswaList.length > 0) {
      setValue(
        'entries',
        siswaList.map((s) => ({
          siswaId: s.id,
          status: 'hadir' as const,
        })),
      );
    }
  }, [siswaList, setValue]);

  const setAllStatus = (status: 'hadir' | 'sakit' | 'izin' | 'alpha') => {
    fields.forEach((_, index) => {
      setValue(`entries.${index}.status`, status);
    });
  };

  const onSubmit = async (values: AbsensiBulkValues) => {
    const siswaIds = values.entries.map((e) => e.siswaId);
    const statuses = values.entries.map((e) => e.status);

    await createBulk.mutateAsync({
      siswaIds,
      kelasId: values.kelasId,
      tanggal: values.tanggal,
      statuses,
    });

    router.push('/dashboard/absensi');
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/dashboard/absensi">
          <Button variant="ghost" size="sm">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Absensi Bulk</h1>
          <p className="text-sm text-gray-500">
            Catat absensi untuk semua siswa dalam satu kelas
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="rounded-lg border bg-white p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Kelas <span className="text-red-500">*</span>
              </label>
              <Input
                {...register('kelasId')}
                placeholder="ID Kelas"
                onChange={(e) => setKelasId(e.target.value)}
              />
              {errors.kelasId && (
                <p className="mt-1 text-xs text-red-500">{errors.kelasId.message}</p>
              )}
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Tanggal <span className="text-red-500">*</span>
              </label>
              <Input type="date" {...register('tanggal')} />
              {errors.tanggal && (
                <p className="mt-1 text-xs text-red-500">{errors.tanggal.message}</p>
              )}
            </div>
          </div>
        </div>

        {/* Quick set all */}
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-gray-700">Set Semua:</span>
          {statusOptions.map((opt) => (
            <Button
              key={opt.value}
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setAllStatus(opt.value)}
            >
              <opt.icon className={`mr-1 h-4 w-4 ${opt.color}`} />
              {opt.label}
            </Button>
          ))}
        </div>

        {/* Student list */}
        <Card>
          <div className="divide-y">
            {siswaList.length === 0 && (
              <div className="p-6 text-center text-sm text-gray-500">
                Pilih kelas terlebih dahulu untuk melihat daftar siswa.
              </div>
            )}
            {siswaList.map((siswa, index) => (
              <div
                key={siswa.id}
                className="flex items-center justify-between px-4 py-3"
              >
                <span className="text-sm font-medium text-gray-900">
                  {siswa.nama}
                </span>
                <div className="flex gap-1">
                  {statusOptions.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setValue(`entries.${index}.status`, opt.value)}
                      className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                        watch(`entries.${index}.status`) === opt.value
                          ? 'bg-teal-100 text-teal-700 ring-1 ring-teal-500'
                          : 'text-gray-500 hover:bg-gray-100'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Card>

        <div className="flex justify-end gap-3">
          <Link href="/dashboard/absensi">
            <Button type="button" variant="outline">Batal</Button>
          </Link>
          <Button type="submit" disabled={createBulk.isPending || siswaList.length === 0}>
            {createBulk.isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Menyimpan...
              </>
            ) : (
              <>
                <Save className="mr-2 h-4 w-4" />
                Simpan Absensi
              </>
            )}
          </Button>
        </div>
      </form>
    </div>
  );
}
