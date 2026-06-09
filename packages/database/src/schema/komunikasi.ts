import { pgTable, uuid, varchar, text, timestamp } from 'drizzle-orm/pg-core';
import { unit } from './lembaga';

export const broadcast = pgTable('broadcast', {
  id: uuid('id').primaryKey().defaultRandom(),
  unitId: uuid('unit_id').notNull().references(() => unit.id),
  judul: varchar('judul', { length: 255 }).notNull(),
  isi: text('isi').notNull(),
  targetRole: varchar('target_role', { length: 50 }),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const pengumuman = pgTable('pengumuman', {
  id: uuid('id').primaryKey().defaultRandom(),
  unitId: uuid('unit_id').notNull().references(() => unit.id),
  judul: varchar('judul', { length: 255 }).notNull(),
  isi: text('isi').notNull(),
  publishedAt: timestamp('published_at'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export type Broadcast = typeof broadcast.$inferSelect;
export type NewBroadcast = typeof broadcast.$inferInsert;
export type Pengumuman = typeof pengumuman.$inferSelect;
export type NewPengumuman = typeof pengumuman.$inferInsert;
