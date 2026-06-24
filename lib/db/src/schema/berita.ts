import { pgTable, text, serial, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const beritaTable = pgTable("berita", {
  id: serial("id").primaryKey(),
  judul: text("judul").notNull(),
  konten: text("konten").notNull(),
  ringkasan: text("ringkasan"),
  kategori: text("kategori").notNull().default("umum"),
  gambar: text("gambar"),
  penulis: text("penulis").notNull().default("Admin"),
  featured: boolean("featured").default(false),
  tanggal: timestamp("tanggal").defaultNow().notNull(),
});

export const insertBeritaSchema = createInsertSchema(beritaTable).omit({ id: true, tanggal: true });
export type InsertBerita = z.infer<typeof insertBeritaSchema>;
export type Berita = typeof beritaTable.$inferSelect;
