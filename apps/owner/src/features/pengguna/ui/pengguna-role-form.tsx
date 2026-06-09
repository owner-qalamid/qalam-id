'use client';

import { useState, useEffect } from 'react';
import { Button } from '@qalam/ui';
import { Save, X, Shield } from 'lucide-react';
import { useUpdateUserRole } from '../logic/use-pengguna';
import type { Role } from '@qalam/utils';

/** Daftar role yang tersedia untuk owner */
const AVAILABLE_ROLES: { value: Role; label: string }[] = [
  { value: 'admin_lembaga', label: 'Admin Lembaga' },
  { value: 'admin_unit', label: 'Admin Unit' },
  { value: 'guru', label: 'Guru' },
  { value: 'siswa', label: 'Siswa' },
  { value: 'ortu', label: 'Orang Tua' },
  { value: 'donatur', label: 'Donatur' },
];

interface PenggunaRoleFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  userId?: string;
  userName?: string;
}

export function PenggunaRoleForm({ open, onOpenChange, userId, userName }: PenggunaRoleFormProps) {
  const [lembagaId, setLembagaId] = useState('');
  const [role, setRole] = useState<Role>('admin_lembaga');
  const [lembagaList, setLembagaList] = useState<{ id: string; nama: string }[]>([]);
  const [lembagaLoading, setLembagaLoading] = useState(false);

  const updateMutation = useUpdateUserRole();

  // Fetch daftar lembaga saat modal dibuka
  useEffect(() => {
    if (open) {
      setLembagaId('');
      setRole('admin_lembaga');
      fetchLembaga();
    }
  }, [open]);

  const fetchLembaga = async () => {
    setLembagaLoading(true);
    try {
      const { db, lembaga } = await import('@qalam/database');
      const { asc } = await import('drizzle-orm');
      const rows = await db
        .select({ id: lembaga.id, nama: lembaga.nama })
        .from(lembaga)
        .orderBy(asc(lembaga.nama));
      setLembagaList(rows);
    } catch (err) {
      console.error('Gagal memuat lembaga:', err);
    } finally {
      setLembagaLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userId || !lembagaId) return;

    updateMutation.mutate(
      { userId, lembagaId, role },
      {
        onSuccess: () => {
          onOpenChange(false);
        },
      },
    );
  };

  if (!open) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-50 bg-black/50"
        onClick={() => !updateMutation.isPending && onOpenChange(false)}
      />

      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="w-full max-w-md rounded-lg border bg-card shadow-lg">
          {/* Header */}
          <div className="flex items-center justify-between border-b px-6 py-4">
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-primary" />
              <h2 className="text-lg font-semibold">Atur Role Pengguna</h2>
            </div>
            <button
              onClick={() => onOpenChange(false)}
              disabled={updateMutation.isPending}
              className="rounded-lg p-1 text-muted-foreground hover:bg-muted"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Body */}
          <form onSubmit={handleSubmit}>
            <div className="space-y-5 px-6 py-5">
              {userName && (
                <div>
                  <p className="text-sm text-muted-foreground">Pengguna</p>
                  <p className="font-medium">{userName}</p>
                </div>
              )}

              {/* Select Lembaga */}
              <div className="space-y-2">
                <label className="text-sm font-medium">
                  Lembaga <span className="text-red-500">*</span>
                </label>
                <select
                  value={lembagaId}
                  onChange={(e) => setLembagaId(e.target.value)}
                  required
                  disabled={lembagaLoading}
                  className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                >
                  <option value="">
                    {lembagaLoading ? 'Memuat...' : 'Pilih lembaga'}
                  </option>
                  {lembagaList.map((l) => (
                    <option key={l.id} value={l.id}>
                      {l.nama}
                    </option>
                  ))}
                </select>
              </div>

              {/* Select Role */}
              <div className="space-y-2">
                <label className="text-sm font-medium">
                  Role <span className="text-red-500">*</span>
                </label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value as Role)}
                  className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                >
                  {AVAILABLE_ROLES.map((r) => (
                    <option key={r.value} value={r.value}>
                      {r.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Error */}
              {updateMutation.isError && (
                <div className="rounded-md bg-red-50 p-3 text-sm text-red-700">
                  {(updateMutation.error as Error)?.message || 'Gagal menyimpan role'}
                </div>
              )}

              {/* Success */}
              {updateMutation.isSuccess && (
                <div className="rounded-md bg-green-50 p-3 text-sm text-green-700">
                  Role berhasil diperbarui.
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="flex justify-end gap-3 border-t px-6 py-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
                disabled={updateMutation.isPending}
              >
                Batal
              </Button>
              <Button
                type="submit"
                disabled={!lembagaId || updateMutation.isPending}
              >
                <Save className="h-4 w-4 mr-2" />
                {updateMutation.isPending ? 'Menyimpan...' : 'Simpan'}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}
