'use client';

import { useQuery } from '@tanstack/react-query';
import { getSystemStats } from '../data/pengaturan.query';

/** Query key factory */
export const pengaturanKeys = {
  all: ['pengaturan'] as const,
  stats: () => [...pengaturanKeys.all, 'stats'] as const,
};

/** Hook: ambil statistik sistem */
export function useSystemStats() {
  return useQuery({
    queryKey: pengaturanKeys.stats(),
    queryFn: getSystemStats,
  });
}
