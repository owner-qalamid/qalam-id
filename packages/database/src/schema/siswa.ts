import { pgTable, uuid, varchar, date, timestamp } from 'drizzle-orm/pg-core';
import { unit } from './lembaga';
import { user } from './user';

export const siswa = pgTable('siswa', {
  id: uuid('id').primaryKey().defaultRandom(),
  unitId: uuid('unit_id').notNull().references(() => unit.id),
  nama: varchar('nama', { length: 255 }).notNull(),
  nis: varchar('nis', { length: 50 }),
  fotoUrl: varchar('foto_url', { length: 512 }),
  tanggalLahir: date('tanggal_lahir'),
  jenisKelamin: varchar('jenis_kelamin', { length: 10 }),
  status: varchar('status', { length: 20 }).default('aktif').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const ortuSiswa = pgTable('ortu_siswa', {
  ortuUserId: uuid('ortu_user_id').notNull().references(() => user.id),
  siswaId: uuid('siswa_id').notNull().references(() => siswa.id),
  hubungan: varchar('hubungan', { length: 20 }).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export type Siswa = typeof siswa.$inferSelect;
export type NewSiswa = typeof siswa.$inferInsert;
export type OrtuSiswa = typeof ortuSiswa.$inferSelect;
