'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  getUserList,
  getUserById,
  getUserStats,
} from '../data/pengguna.query';
import { updateUserRole, deleteUser } from '../data/pengguna.mutation';
import type { PenggunaListParams } from '../data/pengguna.types';
import type { Role } from '@qalam/utils';

/** Query key factory */
export const penggunaKeys = {
  all: ['pengguna'] as const,
  list: (params?: PenggunaListParams) =>
    [...penggunaKeys.all, 'list', params] as const,
  detail: (id: string) => [...penggunaKeys.all, 'detail', id] as const,
  stats: () => [...penggunaKeys.all, 'stats'] as const,
};

/** Hook: daftar pengguna dengan search & pagination */
export function usePenggunaList(params?: PenggunaListParams) {
  return useQuery({
    queryKey: penggunaKeys.list(params),
    queryFn: () => getUserList(params),
  });
}

/** Hook: detail satu pengguna */
export function usePenggunaDetail(id: string) {
  return useQuery({
    queryKey: penggunaKeys.detail(id),
    queryFn: () => getUserById(id),
    enabled: !!id,
  });
}

/** Hook: statistik pengguna */
export function usePenggunaStats() {
  return useQuery({
    queryKey: penggunaKeys.stats(),
    queryFn: getUserStats,
  });
}

/** Hook: update role user */
export function useUpdateUserRole() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({
      userId,
      lembagaId,
      role,
    }: {
      userId: string;
      lembagaId: string;
      role: Role;
    }) => updateUserRole(userId, lembagaId, role),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: penggunaKeys.all });
    },
  });
}

/** Hook: hapus user */
export function useDeleteUser() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (userId: string) => deleteUser(userId),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: penggunaKeys.all });
    },
  });
}
