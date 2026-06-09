import { pgTable, uuid, jsonb, varchar, timestamp } from 'drizzle-orm/pg-core';
import { lembaga, unit } from './lembaga';
import { user } from './user';

export const pendaftaran = pgTable('pendaftaran', {
  id: uuid('id').primaryKey().defaultRandom(),
  lembagaId: uuid('lembaga_id').notNull().references(() => lembaga.id),
  unitId: uuid('unit_id').references(() => unit.id),
  ortuUserId: uuid('ortu_user_id').references(() => user.id),
  calonSiswaData: jsonb('calon_siswa_data').$type<{
    nama: string;
    tanggalLahir?: string;
    jenisKelamin?: string;
    alamat?: string;
    asalSekolah?: string;
  }>().notNull(),
  status: varchar('status', { length: 20 }).default('pending').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export type Pendaftaran = typeof pendaftaran.$inferSelect;
export type NewPendaftaran = typeof pendaftaran.$inferInsert;
