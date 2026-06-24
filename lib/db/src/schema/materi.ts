import { pgTable, text, serial, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const materiTable = pgTable("materi", {
  id: serial("id").primaryKey(),
  judul: text("judul").notNull(),
  mataPelajaran: text("mata_pelajaran").notNull(),
  guru: text("guru").notNull(),
  fileUrl: text("file_url").notNull(),
  tipe: text("tipe").notNull().default("pdf"), // pdf | video | link | dokumen
  kelas: text("kelas").notNull(),
  deskripsi: text("deskripsi"),
  tanggal: timestamp("tanggal").defaultNow().notNull(),
});

export const insertMateriSchema = createInsertSchema(materiTable).omit({ id: true, tanggal: true });
export type InsertMateri = z.infer<typeof insertMateriSchema>;
export type Materi = typeof materiTable.$inferSelect;
