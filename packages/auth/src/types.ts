export type UserRole =
  | 'owner'
  | 'admin_lembaga'
  | 'admin_unit'
  | 'guru'
  | 'ortu'
  | 'donatur'
  | 'siswa';

export interface TenantContext {
  lembagaId: string;
  unitId?: string;
  role: UserRole;
  userId: string;
}
