'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button, Input, Card, CardContent, CardHeader, CardTitle, CardFooter } from '@qalam/ui';
import { Save, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { lembagaSchema, type LembagaFormValues } from '../logic/lembaga.schema';
import type { CreateLembagaPayload, UpdateLembagaPayload } from '../data/lembaga.types';

interface LembagaFormProps {
  /** Data lembaga untuk mode edit — null/kosong = mode create */
  defaultValues?: Partial<LembagaFormValues>;
  /** Loading state saat submit */
  isPending?: boolean;
  /** Handler submit */
  onSubmit: (data: CreateLembagaPayload | UpdateLembagaPayload) => void;
  /** ID lembaga untuk mode edit (digunakan untuk link back) */
  lembagaId?: string;
}

export function LembagaForm({ defaultValues, isPending, onSubmit, lembagaId }: LembagaFormProps) {
  const isEdit = !!lembagaId;

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LembagaFormValues>({
    resolver: zodResolver(lembagaSchema),
    defaultValues: {
      nama: '',
      subdomain: '',
      alamat: '',
      kontak: { phone: '', email: '', website: '' },
      ...defaultValues,
    },
  });

  const handleFormSubmit = (values: LembagaFormValues) => {
    const payload: any = {
      nama: values.nama,
      subdomain: values.subdomain,
      alamat: values.alamat || undefined,
    };
    if (values.kontak?.phone || values.kontak?.email || values.kontak?.website) {
      payload.kontak = {};
      if (values.kontak.phone) payload.kontak.phone = values.kontak.phone;
      if (values.kontak.email) payload.kontak.email = values.kontak.email;
      if (values.kontak.website) payload.kontak.website = values.kontak.website;
    }
    onSubmit(payload);
  };

  const backUrl = lembagaId ? `/lembaga/${lembagaId}` : '/lembaga';

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)}>
      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Link href={backUrl}>
              <Button type="button" variant="ghost" size="icon">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <div>
              <CardTitle>{isEdit ? 'Edit Lembaga' : 'Lembaga Baru'}</CardTitle>
              <p className="text-sm text-muted-foreground mt-1">
                {isEdit
                  ? 'Perbarui informasi lembaga'
                  : 'Tambahkan lembaga baru ke platform'}
              </p>
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Nama */}
          <div className="space-y-2">
            <label className="text-sm font-medium">
              Nama Lembaga <span className="text-red-500">*</span>
            </label>
            <Input
              {...register('nama')}
              placeholder="Masukkan nama lembaga"
            />
            {errors.nama && (
              <p className="text-sm text-red-500">{errors.nama.message}</p>
            )}
          </div>

          {/* Subdomain */}
          <div className="space-y-2">
            <label className="text-sm font-medium">
              Subdomain <span className="text-red-500">*</span>
            </label>
            <div className="flex items-center gap-1">
              <Input
                {...register('subdomain')}
                placeholder="nama-lembaga"
                className="flex-1"
              />
              <span className="text-sm text-muted-foreground shrink-0">
                .qalam.id
              </span>
            </div>
            {errors.subdomain && (
              <p className="text-sm text-red-500">{errors.subdomain.message}</p>
            )}
            <p className="text-xs text-muted-foreground">
              Huruf kecil, angka, dan tanda hubung saja.
            </p>
          </div>

          {/* Alamat */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Alamat</label>
            <Input
              {...register('alamat')}
              placeholder="Alamat lengkap lembaga"
            />
            {errors.alamat && (
              <p className="text-sm text-red-500">{errors.alamat.message}</p>
            )}
          </div>

          {/* Kontak — divider */}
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
                  placeholder="email@lembaga.com"
                  type="email"
                />
                {errors.kontak?.email && (
                  <p className="text-sm text-red-500">{errors.kontak.email.message}</p>
                )}
              </div>
            </div>
            <div className="space-y-2 mt-4">
              <label className="text-sm font-medium">Website</label>
              <Input
                {...register('kontak.website')}
                placeholder="https://lembaga.com"
              />
              {errors.kontak?.website && (
                <p className="text-sm text-red-500">{errors.kontak.website.message}</p>
              )}
            </div>
          </div>
        </CardContent>

        <CardFooter className="flex justify-end gap-3 border-t px-6 py-4">
          <Link href={backUrl}>
            <Button type="button" variant="outline" disabled={isPending}>
              Batal
            </Button>
          </Link>
          <Button type="submit" disabled={isPending}>
            <Save className="h-4 w-4 mr-2" />
            {isPending ? 'Menyimpan...' : isEdit ? 'Simpan Perubahan' : 'Buat Lembaga'}
          </Button>
        </CardFooter>
      </Card>
    </form>
  );
}
