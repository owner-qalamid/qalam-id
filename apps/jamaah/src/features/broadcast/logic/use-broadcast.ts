'use client';

import { useQuery } from '@tanstack/react-query';
import { getBroadcastList, getPengumumanList } from '../data/broadcast.query';

export function useBroadcastList(unitId?: string) {
  return useQuery({
    queryKey: ['broadcast', 'list', unitId],
    queryFn: () => getBroadcastList(unitId),
  });
}

export function usePengumumanList(unitId?: string) {
  return useQuery({
    queryKey: ['pengumuman', 'list', unitId],
    queryFn: () => getPengumumanList(unitId),
  });
}
