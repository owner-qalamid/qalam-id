'use client';

import { useState } from 'react';
import { useProfile, useUpdateProfile } from '@/features/profile/logic/use-profile';
import { useAuth } from '@/lib/auth-context';
import ProfileCard from '@/features/profile/ui/profile-card';
import ProfileForm from '@/features/profile/ui/profile-form';
import ProfileActions from '@/features/profile/ui/profile-actions';
import type { ProfileFormValues } from '@/features/profile/logic/profile.schema';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function ProfilePage() {
  const { user, logout } = useAuth();
  const { data: profile, isLoading } = useProfile(user?.id);
  const updateProfile = useUpdateProfile();
  const [isEditing, setIsEditing] = useState(false);

  const handleSave = async (data: ProfileFormValues) => {
    if (!user?.id) return;
    try {
      await updateProfile.mutateAsync({
        userId: user.id,
        data: {
          nama: data.nama,
          phone: data.phone || null,
        },
      });
      console.log('Profil berhasil diperbarui');
      setIsEditing(false);
    } catch (error) {
      console.error('Gagal memperbarui profil:', error);
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error('Gagal keluar:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-4">
        <div className="flex items-center gap-3">
          <Link href="/" className="text-gray-500 hover:text-gray-700">
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <h1 className="text-xl font-bold text-gray-900">Pengaturan</h1>
        </div>
      </div>

      <div className="max-w-lg mx-auto px-4 py-6 space-y-4">
        {isEditing ? (
          <ProfileForm
            profile={profile}
            isPending={updateProfile.isPending}
            onSave={handleSave}
            onCancel={() => setIsEditing(false)}
          />
        ) : (
          <ProfileCard
            profile={profile}
            isLoading={isLoading}
            onEdit={() => setIsEditing(true)}
          />
        )}

        <ProfileActions onLogout={handleLogout} />
      </div>
    </div>
  );
}
