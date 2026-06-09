'use client';

import { useQuery, useMutation } from '@tanstack/react-query';
import { getPendaftaranByEmail, getUnits } from '../data/pendaftaran.query';
import { createPendaftaran } from '../data/pendaftaran.mutation';
import type { CreatePendaftaranInput } from '../data/pendaftaran.types';

export function useCekPendaftaran(email: string | undefined) {
  return useQuery({
    queryKey: ['pendaftaran', 'cek', email],
    queryFn: () => getPendaftaranByEmail(email!),
    enabled: !!email && email.length > 0,
  });
}

export function useUnits(lembagaId: string | undefined) {
  return useQuery({
    queryKey: ['units', lembagaId],
    queryFn: () => getUnits(lembagaId!),
    enabled: !!lembagaId,
  });
}

export function useCreatePendaftaran() {
  return useMutation({
    mutationFn: (data: CreatePendaftaranInput) => createPendaftaran(data),
  });
}
