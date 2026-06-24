import { pgTable, text, serial, integer, numeric } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const nilaiTable = pgTable("nilai", {
  id: serial("id").primaryKey(),
  siswaId: integer("siswa_id").notNull(),
  mataPelajaran: text("mata_pelajaran").notNull(),
  nilaiHarian: numeric("nilai_harian", { precision: 5, scale: 2 }).notNull(),
  nilaiUTS: numeric("nilai_uts", { precision: 5, scale: 2 }).notNull(),
  nilaiUAS: numeric("nilai_uas", { precision: 5, scale: 2 }).notNull(),
  nilaiAkhir: numeric("nilai_akhir", { precision: 5, scale: 2 }),
  semester: integer("semester").notNull(),
  tahunAjaran: text("tahun_ajaran").notNull(),
  predikat: text("predikat"),
});

export const insertNilaiSchema = createInsertSchema(nilaiTable).omit({ id: true });
export type InsertNilai = z.infer<typeof insertNilaiSchema>;
export type Nilai = typeof nilaiTable.$inferSelect;
