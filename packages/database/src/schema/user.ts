import { pgTable, uuid, varchar, timestamp } from 'drizzle-orm/pg-core';
import { lembaga, unit } from './lembaga';

export const user = pgTable('user', {
  id: uuid('id').primaryKey().defaultRandom(),
  email: varchar('email', { length: 255 }).unique().notNull(),
  phone: varchar('phone', { length: 20 }),
  nama: varchar('nama', { length: 255 }).notNull(),
  avatarUrl: varchar('avatar_url', { length: 512 }),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const userLembaga = pgTable('user_lembaga', {
  userId: uuid('user_id').notNull().references(() => user.id),
  lembagaId: uuid('lembaga_id').notNull().references(() => lembaga.id),
  role: varchar('role', { length: 50 }).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const userUnit = pgTable('user_unit', {
  userId: uuid('user_id').notNull().references(() => user.id),
  unitId: uuid('unit_id').notNull().references(() => unit.id),
  role: varchar('role', { length: 50 }).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export type User = typeof user.$inferSelect;
export type NewUser = typeof user.$inferInsert;
export type UserLembaga = typeof userLembaga.$inferSelect;
export type UserUnit = typeof userUnit.$inferSelect;
