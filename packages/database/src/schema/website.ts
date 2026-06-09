import {
  pgTable, uuid, varchar, text, jsonb, timestamp,
} from 'drizzle-orm/pg-core';
import { lembaga, unit } from './lembaga';

export const websiteConfig = pgTable('website_config', {
  id: uuid('id').primaryKey().defaultRandom(),
  lembagaId: uuid('lembaga_id').notNull().references(() => lembaga.id),
  theme: jsonb('theme').$type<{
    primaryColor?: string;
    secondaryColor?: string;
    fontFamily?: string;
  }>(),
  seoConfig: jsonb('seo_config').$type<{
    title?: string;
    description?: string;
    ogImage?: string;
  }>(),
  customDomain: varchar('custom_domain', { length: 255 }),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const galeri = pgTable('galeri', {
  id: uuid('id').primaryKey().defaultRandom(),
  unitId: uuid('unit_id').notNull().references(() => unit.id),
  judul: varchar('judul', { length: 255 }).notNull(),
  deskripsi: text('deskripsi'),
  mediaUrls: jsonb('media_urls').$type<string[]>().notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export type WebsiteConfig = typeof websiteConfig.$inferSelect;
export type NewWebsiteConfig = typeof websiteConfig.$inferInsert;
export type Galeri = typeof galeri.$inferSelect;
export type NewGaleri = typeof galeri.$inferInsert;
