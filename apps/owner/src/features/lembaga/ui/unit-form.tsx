'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button, Input, Card, CardContent, CardHeader, CardTitle, CardFooter } from '@qalam/ui';
import { Save, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { unitSchema, type UnitFormValues } from '../logic/lembaga.schema';
import { UNIT_TYPES, UNIT_TYPE_LABELS } from '@qalam/utils';
import type { CreateUnitPayload, UpdateUnitPayload } from '../data/lembaga.types';

interface UnitFormProps {
  lembagaId: string;
  defaultValues?: Partial<UnitFormValues>;
  isPending?: boolean;
  onSubmit: (data: CreateUnitPayload | UpdateUnitPayload) => void;
  isEdit?: boolean;
}

export function UnitForm({ lembagaId, defaultValues, isPending, onSubmit, isEdit }: UnitFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<UnitFormValues>({
    resolver: zodResolver(unitSchema),
    defaultValues: {
      nama: '',
      type: '',
      alamat: '',
      kontak: { phone: '', email: '' },
      ...defaultValues,
    },
  });

  const handleFormSubmit = (values: UnitFormValues) => {
    const payload: any = {
      nama: values.nama,
      type: values.type,
      alamat: values.alamat || undefined,
    };
    if (values.kontak?.phone || values.kontak?.email) {
      payload.kontak = {};
      if (values.kontak.phone) payload.kontak.phone = values.kontak.phone;
      if (values.kontak.email) payload.kontak.email = values.kontak.email;
    }
    onSubmit(payload);
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)}>
      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Link href={`/lembaga/${lembagaId}`}>
              <Button type="button" variant="ghost" size="icon">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <div>
              <CardTitle>{isEdit ? 'Edit Unit' : 'Unit Baru'}</CardTitle>
              <p className="text-sm text-muted-foreground mt-1">
                {isEdit ? 'Perbarui data unit' : 'Tambahkan unit baru ke lembaga'}
              </p>
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Nama */}
          <div className="space-y-2">
            <label className="text-sm font-medium">
              Nama Unit <span className="text-red-500">*</span>
            </label>
            <Input
              {...register('nama')}
              placeholder="Masukkan nama unit"
            />
            {errors.nama && (
              <p className="text-sm text-red-500">{errors.nama.message}</p>
            )}
          </div>

          {/* Tipe */}
          <div className="space-y-2">
            <label className="text-sm font-medium">
              Tipe Unit <span className="text-red-500">*</span>
            </label>
            <select
              {...register('type')}
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <option value="">-- Pilih Tipe --</option>
              {UNIT_TYPES.map((t) => (
                <option key={t} value={t}>
                  {UNIT_TYPE_LABELS[t]}
                </option>
              ))}
            </select>
            {errors.type && (
              <p className="text-sm text-red-500">{errors.type.message}</p>
            )}
          </div>

          {/* Alamat */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Alamat</label>
            <Input
              {...register('alamat')}
              placeholder="Alamat lengkap unit"
            />
            {errors.alamat && (
              <p className="text-sm text-red-500">{errors.alamat.message}</p>
            )}
          </div>

          {/* Kontak */}
          <div className="border-t pt-4">
            <h4 className="text-sm font-semibold mb-3">Kontak</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">No. Telepon</label>
                <Input
                  {...register('kontak.phone')}
                  placeholder="+628123456789"
                />
                {errors.kontak?.phone && (
                  <p className="text-sm text-red-500">{errors.kontak.phone.message}</p>
                )}
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Email</label>
                <Input
                  {...register('kontak.email')}
                  placeholder="email@unit.com"
                  type="email"
                />
                {errors.kontak?.email && (
                  <p className="text-sm text-red-500">{errors.kontak.email.message}</p>
                )}
              </div>
            </div>
          </div>
        </CardContent>

        <CardFooter className="flex justify-end gap-3 border-t px-6 py-4">
          <Link href={`/lembaga/${lembagaId}`}>
            <Button type="button" variant="outline" disabled={isPending}>
              Batal
            </Button>
          </Link>
          <Button type="submit" disabled={isPending}>
            <Save className="h-4 w-4 mr-2" />
            {isPending ? 'Menyimpan...' : isEdit ? 'Simpan Perubahan' : 'Buat Unit'}
          </Button>
        </CardFooter>
      </Card>
    </form>
  );
}
