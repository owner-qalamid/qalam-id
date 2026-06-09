import { pgTable, uuid, varchar, timestamp, jsonb } from 'drizzle-orm/pg-core';

export const lembaga = pgTable('lembaga', {
  id: uuid('id').primaryKey().defaultRandom(),
  nama: varchar('nama', { length: 255 }).notNull(),
  logo: varchar('logo', { length: 512 }),
  alamat: varchar('alamat', { length: 512 }),
  kontak: jsonb('kontak').$type<{ phone?: string; email?: string; website?: string }>(),
  config: jsonb('config').$type<Record<string, unknown>>(),
  domainCustom: varchar('domain_custom', { length: 255 }),
  subdomain: varchar('subdomain', { length: 100 }).unique(),
  tier: varchar('tier', { length: 20 }).default('starter').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const unit = pgTable('unit', {
  id: uuid('id').primaryKey().defaultRandom(),
  lembagaId: uuid('lembaga_id').notNull().references(() => lembaga.id),
  nama: varchar('nama', { length: 255 }).notNull(),
  type: varchar('type', { length: 50 }).notNull(),
  alamat: varchar('alamat', { length: 512 }),
  kontak: jsonb('kontak').$type<{ phone?: string; email?: string }>(),
  config: jsonb('config').$type<Record<string, unknown>>(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export type Lembaga = typeof lembaga.$inferSelect;
export type NewLembaga = typeof lembaga.$inferInsert;
export type Unit = typeof unit.$inferSelect;
export type NewUnit = typeof unit.$inferInsert;
