import { pgTable, text, serial, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const galeriTable = pgTable("galeri", {
  id: serial("id").primaryKey(),
  judul: text("judul").notNull(),
  url: text("url").notNull(),
  tipe: text("tipe").notNull().default("foto"), // foto | video
  kategori: text("kategori").notNull().default("kegiatan"),
  deskripsi: text("deskripsi"),
  tanggal: timestamp("tanggal").defaultNow().notNull(),
});

export const insertGaleriSchema = createInsertSchema(galeriTable).omit({ id: true, tanggal: true });
export type InsertGaleri = z.infer<typeof insertGaleriSchema>;
export type Galeri = typeof galeriTable.$inferSelect;
