'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button, Input, Card, CardHeader, CardTitle, CardContent } from '@qalam/ui';
import { createBrowserClient } from '@qalam/auth';
import { useTenant } from '@/lib/tenant-context';
import { useCreateTagihan } from '../logic/use-tagihan';
import { tagihanSchema, type TagihanSchema } from '../logic/tagihan.schema';
import { JENIS_TAGIHAN_LABEL } from '../data/tagihan.types';

const currentYear = new Date().getFullYear();
const years = Array.from({ length: 5 }, (_, i) => currentYear - 2 + i);
const months = [
  { value: 1, label: 'Januari' },
  { value: 2, label: 'Februari' },
  { value: 3, label: 'Maret' },
  { value: 4, label: 'April' },
  { value: 5, label: 'Mei' },
  { value: 6, label: 'Juni' },
  { value: 7, label: 'Juli' },
  { value: 8, label: 'Agustus' },
  { value: 9, label: 'September' },
  { value: 10, label: 'Oktober' },
  { value: 11, label: 'November' },
  { value: 12, label: 'Desember' },
];

interface SiswaOption {
  id: string;
  nama: string;
  nis: string;
}

export function TagihanForm() {
  const router = useRouter();
  const { lembagaId } = useTenant();
  const createTagihan = useCreateTagihan();
  const [siswaList, setSiswaList] = useState<SiswaOption[]>([]);
  const [loadingSiswa, setLoadingSiswa] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setValue,
    watch,
  } = useForm<TagihanSchema>({
    resolver: zodResolver(tagihanSchema),
    defaultValues: {
      bulan: new Date().getMonth() + 1,
      tahun: currentYear,
      jumlah: 0,
      jenis: 'spp',
    },
  });

  useEffect(() => {
    if (!lembagaId) return;

    const fetchSiswa = async () => {
      setLoadingSiswa(true);
      const supabase = createBrowserClient();
      const { data } = await supabase
        .from('siswa')
        .select('id, nama, nis')
        .in(
          'unit_id',
          (
            await supabase
              .from('unit')
              .select('id')
              .eq('lembaga_id', lembagaId)
          ).data?.map((u) => u.id) || [],
        )
        .order('nama');

      setSiswaList((data as SiswaOption[]) || []);
      setLoadingSiswa(false);
    };

    fetchSiswa();
  }, [lembagaId]);

  const onSubmit = async (data: TagihanSchema) => {
    try {
      await createTagihan.mutateAsync(data);
      router.push('/dashboard/tagihan');
    } catch {
      // Error handled by mutation
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Buat Tagihan Baru</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Pilih Siswa */}
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Siswa
            </label>
            <select
              {...register('siswaId')}
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
            >
              <option value="">-- Pilih Siswa --</option>
              {loadingSiswa ? (
                <option disabled>Memuat...</option>
              ) : (
                siswaList.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.nama} ({s.nis})
                  </option>
                ))
              )}
            </select>
            {errors.siswaId && (
              <p className="mt-1 text-xs text-red-500">
                {errors.siswaId.message}
              </p>
            )}
          </div>

          {/* Bulan */}
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Bulan
            </label>
            <select
              {...register('bulan', { valueAsNumber: true })}
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
            >
              {months.map((m) => (
                <option key={m.value} value={m.value}>
                  {m.label}
                </option>
              ))}
            </select>
          </div>

          {/* Tahun */}
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Tahun
            </label>
            <select
              {...register('tahun', { valueAsNumber: true })}
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
            >
              {years.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </div>

          {/* Jenis */}
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Jenis Tagihan
            </label>
            <select
              {...register('jenis')}
              className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
            >
              {Object.entries(JENIS_TAGIHAN_LABEL).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </div>

          {/* Jumlah */}
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Jumlah (Rp)
            </label>
            <Input
              type="number"
              min={0}
              placeholder="0"
              {...register('jumlah', { valueAsNumber: true })}
            />
            {errors.jumlah && (
              <p className="mt-1 text-xs text-red-500">
                {errors.jumlah.message}
              </p>
            )}
          </div>

          <div className="flex items-center gap-3 pt-2">
            <Button type="submit" disabled={isSubmitting || createTagihan.isPending}>
              {createTagihan.isPending ? 'Menyimpan...' : 'Simpan Tagihan'}
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => router.back()}
            >
              Batal
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
