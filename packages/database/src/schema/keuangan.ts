import {
  pgTable, uuid, varchar, integer, date, text, timestamp,
} from 'drizzle-orm/pg-core';
import { lembaga, unit } from './lembaga';
import { user } from './user';
import { siswa } from './siswa';

export const tagihan = pgTable('tagihan', {
  id: uuid('id').primaryKey().defaultRandom(),
  siswaId: uuid('siswa_id').notNull().references(() => siswa.id),
  bulan: integer('bulan').notNull(),
  tahun: integer('tahun').notNull(),
  jumlah: integer('jumlah').notNull(),
  status: varchar('status', { length: 20 }).default('belum_lunas').notNull(),
  jenis: varchar('jenis', { length: 50 }).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const pembayaran = pgTable('pembayaran', {
  id: uuid('id').primaryKey().defaultRandom(),
  tagihanId: uuid('tagihan_id').notNull().references(() => tagihan.id),
  tanggal: date('tanggal').notNull(),
  jumlah: integer('jumlah').notNull(),
  metode: varchar('metode', { length: 50 }).notNull(),
  buktiUrl: varchar('bukti_url', { length: 512 }),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const donasi = pgTable('donasi', {
  id: uuid('id').primaryKey().defaultRandom(),
  lembagaId: uuid('lembaga_id').notNull().references(() => lembaga.id),
  unitId: uuid('unit_id').references(() => unit.id),
  donaturUserId: uuid('donatur_user_id').references(() => user.id),
  jumlah: integer('jumlah').notNull(),
  tanggal: date('tanggal').notNull(),
  keterangan: text('keterangan'),
  status: varchar('status', { length: 20 }).default('pending').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export type Tagihan = typeof tagihan.$inferSelect;
export type NewTagihan = typeof tagihan.$inferInsert;
export type Pembayaran = typeof pembayaran.$inferSelect;
export type Donasi = typeof donasi.$inferSelect;
