'use client';

import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button, Input, Card, CardHeader, CardTitle, CardContent } from '@qalam/ui';
import { profileSchema, type ProfileFormValues } from '../logic/profile.schema';
import type { UserProfile } from '../data/profile.types';
import { Save, X } from 'lucide-react';

interface ProfileFormProps {
  profile: UserProfile | undefined;
  isPending: boolean;
  onSave: (data: ProfileFormValues) => void;
  onCancel: () => void;
}

export default function ProfileForm({ profile, isPending, onSave, onCancel }: ProfileFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      nama: profile?.nama ?? '',
      phone: profile?.phone ?? '',
    },
  });

  useEffect(() => {
    if (profile) {
      reset({
        nama: profile.nama,
        phone: profile.phone ?? '',
      });
    }
  }, [profile, reset]);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Edit Profil</CardTitle>
        <button onClick={onCancel} className="text-gray-400 hover:text-gray-600">
          <X className="h-5 w-5" />
        </button>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSave)} className="space-y-4">
          {/* Email (read-only) */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <Input
              value={profile?.email ?? ''}
              disabled
              className="bg-gray-50"
            />
            <p className="text-xs text-gray-400 mt-1">
              Email tidak dapat diubah
            </p>
          </div>

          {/* Nama */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Nama
            </label>
            <Input
              {...register('nama')}
              placeholder="Nama lengkap"
            />
            {errors.nama && (
              <p className="text-red-500 text-sm mt-1">{errors.nama.message}</p>
            )}
          </div>

          {/* No. Telepon */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              No. Telepon
            </label>
            <Input
              type="tel"
              {...register('phone')}
              placeholder="08xxxxxxxxxx"
            />
            {errors.phone && (
              <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>
            )}
          </div>

          <div className="flex gap-3 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={onCancel}
              className="flex-1"
            >
              Batal
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting || isPending}
              className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white"
            >
              <Save className="h-4 w-4 mr-1" />
              {isPending ? 'Menyimpan...' : 'Simpan'}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
