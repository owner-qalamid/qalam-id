'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  getTagihanByOrtu,
  getTagihanById,
  getTagihanStats,
  namaBulan,
} from '../data/tagihan.query';
import { createPembayaran, updatePembayaran } from '../data/tagihan.mutation';
import type {
  TagihanListItem,
  TagihanDetail,
  TagihanStats,
  CreatePembayaranData,
  UpdatePembayaranData,
} from '../data/tagihan.types';

export function useTagihanList(ortuUserId: string | undefined) {
  return useQuery<TagihanListItem[]>({
    queryKey: ['tagihan', 'list', ortuUserId],
    queryFn: () => getTagihanByOrtu(ortuUserId!),
    enabled: !!ortuUserId,
  });
}

export function useTagihanById(tagihanId: string | undefined) {
  return useQuery<TagihanDetail | null>({
    queryKey: ['tagihan', 'detail', tagihanId],
    queryFn: () => getTagihanById(tagihanId!),
    enabled: !!tagihanId,
  });
}

export function useTagihanStats(ortuUserId: string | undefined) {
  return useQuery<TagihanStats>({
    queryKey: ['tagihan', 'stats', ortuUserId],
    queryFn: () => getTagihanStats(ortuUserId!),
    enabled: !!ortuUserId,
  });
}

export function useBayarTagihan() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreatePembayaranData) => createPembayaran(data),
    onSuccess: () => {
      // Invalidate all tagihan queries to refresh data
      queryClient.invalidateQueries({ queryKey: ['tagihan'] });
    },
  });
}

export function useUpdatePembayaran() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: UpdatePembayaranData) => updatePembayaran(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tagihan'] });
    },
  });
}

export { namaBulan };
