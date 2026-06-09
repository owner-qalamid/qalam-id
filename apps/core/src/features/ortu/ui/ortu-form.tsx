'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button, Input } from '@qalam/ui';
import {
  ortuFormSchema,
  type OrtuFormValues,
} from '../logic/ortu.schema';
import { useCreateOrtu, useUpdateOrtu, useLinkOrtuToSiswa, useUnlinkOrtuFromSiswa } from '../logic/use-ortu';
import { useTenant } from '@/lib/tenant-context';
import { useRouter } from 'next/navigation';
import { Loader2, Save, ArrowLeft, Link2, Unlink, UserPlus } from 'lucide-react';
import Link from 'next/link';
import type { User } from '@qalam/database';
import { useState } from 'react';

interface OrtuFormProps {
  ortu?: User;
  isEdit?: boolean;
  siswaList?: { id: string; nama: string }[];
  linkedSiswa?: { siswaId: string; nama: string; hubungan: string }[];
}

export default function OrtuForm({ ortu, isEdit, siswaList = [], linkedSiswa = [] }: OrtuFormProps) {
  const router = useRouter();
  const { units } = useTenant();
  const createOrtu = useCreateOrtu();
  const updateOrtu = useUpdateOrtu();
  const linkOrtu = useLinkOrtuToSiswa();
  const unlinkOrtu = useUnlinkOrtuFromSiswa();
  const isPending = createOrtu.isPending || updateOrtu.isPending;

  const [selectedSiswaId, setSelectedSiswaId] = useState('');
  const [selectedHubungan, setSelectedHubungan] = useState<'ayah' | 'ibu' | 'wali'>('ayah');
  const [localLinkedSiswa, setLocalLinkedSiswa] = useState(linkedSiswa);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<OrtuFormValues>({
    resolver: zodResolver(ortuFormSchema),
    defaultValues: {
      nama: ortu?.nama || '',
      email: ortu?.email || '',
      phone: ortu?.phone || '',
    },
  });

  const onSubmit = async (values: OrtuFormValues) => {
    if (isEdit && ortu) {
      await updateOrtu.mutateAsync({
        id: ortu.id,
        data: { nama: values.nama, email: values.email, phone: values.phone || null },
      });
      router.push(`/dashboard/ortu/${ortu.id}`);
    } else {
      const newOrtu = await createOrtu.mutateAsync({
        nama: values.nama,
        email: values.email,
        phone: values.phone || null,
      });
      router.push(`/dashboard/ortu/${newOrtu.id}`);
    }
  };

  const handleLink = async () => {
    if (!selectedSiswaId || !ortu) return;
    await linkOrtu.mutateAsync({
      ortuUserId: ortu.id,
      siswaId: selectedSiswaId,
      hubungan: selectedHubungan,
    });
    const siswa = siswaList.find((s) => s.id === selectedSiswaId);
    setLocalLinkedSiswa((prev) => [
      ...prev,
      { siswaId: selectedSiswaId, nama: siswa?.nama || '', hubungan: selectedHubungan },
    ]);
    setSelectedSiswaId('');
  };

  const handleUnlink = async (siswaId: string) => {
    if (!ortu) return;
    await unlinkOrtu.mutateAsync({ ortuUserId: ortu.id, siswaId });
    setLocalLinkedSiswa((prev) => prev.filter((s) => s.siswaId !== siswaId));
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="flex items-center gap-4">
        <Link href={ortu ? `/dashboard/ortu/${ortu.id}` : '/dashboard/ortu'}>
          <Button variant="ghost" size="sm">
            <ArrowLeft className="h-4 w-4" />
          </Button>
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            {isEdit ? 'Edit Orang Tua' : 'Tambah Orang Tua Baru'}
          </h1>
          <p className="text-sm text-gray-500">
            {isEdit ? 'Perbarui data orang tua/wali' : 'Isi form untuk menambahkan orang tua/wali'}
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="rounded-lg border bg-white p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Nama Lengkap <span className="text-red-500">*</span>
            </label>
            <Input
              {...register('nama')}
              placeholder="Masukkan nama lengkap"
            />
            {errors.nama && (
              <p className="mt-1 text-xs text-red-500">{errors.nama.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email <span className="text-red-500">*</span>
            </label>
            <Input
              type="email"
              {...register('email')}
              placeholder="email@example.com"
            />
            {errors.email && (
              <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Nomor Telepon
            </label>
            <Input
              {...register('phone')}
              placeholder="08123456789"
            />
            {errors.phone && (
              <p className="mt-1 text-xs text-red-500">{errors.phone.message}</p>
            )}
          </div>
        </div>

        {/* Link to siswa section (edit mode only) */}
        {isEdit && ortu && (
          <div className="rounded-lg border bg-white p-6 space-y-4">
            <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
              <Link2 className="h-5 w-5" />
              Hubungkan ke Siswa
            </h3>

            {/* Existing links */}
            {localLinkedSiswa.length > 0 && (
              <div className="space-y-2">
                <p className="text-sm font-medium text-gray-600">Siswa terhubung:</p>
                {localLinkedSiswa.map((s) => (
                  <div key={s.siswaId} className="flex items-center justify-between rounded-md bg-gray-50 px-3 py-2">
                    <div>
                      <span className="text-sm font-medium text-gray-900">{s.nama}</span>
                      <span className="ml-2 text-xs text-gray-500">({s.hubungan})</span>
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => handleUnlink(s.siswaId)}
                    >
                      <Unlink className="h-4 w-4 text-red-500" />
                    </Button>
                  </div>
                ))}
              </div>
            )}

            {/* Add new link */}
            {siswaList.length > 0 && (
              <div className="flex items-end gap-2">
                <div className="flex-1">
                  <label className="block text-sm font-medium text-gray-700 mb-1">Pilih Siswa</label>
                  <select
                    value={selectedSiswaId}
                    onChange={(e) => setSelectedSiswaId(e.target.value)}
                    className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm"
                  >
                    <option value="">-- Pilih Siswa --</option>
                    {siswaList.map((s) => (
                      <option key={s.id} value={s.id}>{s.nama}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Hubungan</label>
                  <select
                    value={selectedHubungan}
                    onChange={(e) => setSelectedHubungan(e.target.value as 'ayah' | 'ibu' | 'wali')}
                    className="rounded-md border border-gray-300 px-3 py-2 text-sm"
                  >
                    <option value="ayah">Ayah</option>
                    <option value="ibu">Ibu</option>
                    <option value="wali">Wali</option>
                  </select>
                </div>
                <Button
                  type="button"
                  size="sm"
                  onClick={handleLink}
                  disabled={!selectedSiswaId || linkOrtu.isPending}
                >
                  <UserPlus className="mr-1 h-4 w-4" />
                  Hubungkan
                </Button>
              </div>
            )}
          </div>
        )}

        <div className="flex justify-end gap-3">
          <Link href={ortu ? `/dashboard/ortu/${ortu.id}` : '/dashboard/ortu'}>
            <Button type="button" variant="outline">Batal</Button>
          </Link>
          <Button type="submit" disabled={isPending}>
            {isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Menyimpan...
              </>
            ) : (
              <>
                <Save className="mr-2 h-4 w-4" />
                Simpan
              </>
            )}
          </Button>
        </div>
      </form>
    </div>
  );
}
