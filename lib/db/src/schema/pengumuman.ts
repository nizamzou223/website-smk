import { pgTable, text, serial, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const pengumumanTable = pgTable("pengumuman", {
  id: serial("id").primaryKey(),
  judul: text("judul").notNull(),
  isi: text("isi").notNull(),
  penerima: text("penerima").notNull().default("semua"), // semua | kelas tertentu
  penting: boolean("penting").default(false),
  tanggal: timestamp("tanggal").defaultNow().notNull(),
});

export const insertPengumumanSchema = createInsertSchema(pengumumanTable).omit({ id: true, tanggal: true });
export type InsertPengumuman = z.infer<typeof insertPengumumanSchema>;
export type Pengumuman = typeof pengumumanTable.$inferSelect;
