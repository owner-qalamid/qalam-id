import {
  pgTable, uuid, varchar, integer, date, text, timestamp,
} from 'drizzle-orm/pg-core';
import { unit } from './lembaga';
import { user } from './user';
import { siswa } from './siswa';

export const guru = pgTable('guru', {
  id: uuid('id').primaryKey().defaultRandom(),
  unitId: uuid('unit_id').notNull().references(() => unit.id),
  userId: uuid('user_id').references(() => user.id),
  nama: varchar('nama', { length: 255 }).notNull(),
  mataPelajaran: varchar('mata_pelajaran', { length: 100 }),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const kelas = pgTable('kelas', {
  id: uuid('id').primaryKey().defaultRandom(),
  unitId: uuid('unit_id').notNull().references(() => unit.id),
  nama: varchar('nama', { length: 100 }).notNull(),
  waliKelasGuruId: uuid('wali_kelas_guru_id').references(() => guru.id),
  tahunAjar: varchar('tahun_ajar', { length: 20 }).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const absensi = pgTable('absensi', {
  id: uuid('id').primaryKey().defaultRandom(),
  siswaId: uuid('siswa_id').notNull().references(() => siswa.id),
  kelasId: uuid('kelas_id').notNull().references(() => kelas.id),
  tanggal: date('tanggal').notNull(),
  status: varchar('status', { length: 20 }).notNull(),
  keterangan: text('keterangan'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const nilai = pgTable('nilai', {
  id: uuid('id').primaryKey().defaultRandom(),
  siswaId: uuid('siswa_id').notNull().references(() => siswa.id),
  mataPelajaran: varchar('mata_pelajaran', { length: 100 }).notNull(),
  jenis: varchar('jenis', { length: 50 }).notNull(),
  nilai: integer('nilai').notNull(),
  semester: varchar('semester', { length: 20 }).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const raport = pgTable('raport', {
  id: uuid('id').primaryKey().defaultRandom(),
  siswaId: uuid('siswa_id').notNull().references(() => siswa.id),
  semester: varchar('semester', { length: 20 }).notNull(),
  fileUrl: varchar('file_url', { length: 512 }),
  catatan: text('catatan'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export type Guru = typeof guru.$inferSelect;
export type NewGuru = typeof guru.$inferInsert;
export type Kelas = typeof kelas.$inferSelect;
export type NewKelas = typeof kelas.$inferInsert;
export type Absensi = typeof absensi.$inferSelect;
export type Nilai = typeof nilai.$inferSelect;
export type Raport = typeof raport.$inferSelect;
