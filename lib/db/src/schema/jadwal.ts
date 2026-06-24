import { pgTable, text, serial } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const jadwalTable = pgTable("jadwal", {
  id: serial("id").primaryKey(),
  hari: text("hari").notNull(),
  jamMulai: text("jam_mulai").notNull(),
  jamSelesai: text("jam_selesai").notNull(),
  mataPelajaran: text("mata_pelajaran").notNull(),
  guru: text("guru").notNull(),
  ruangan: text("ruangan").notNull(),
  kelas: text("kelas").notNull(),
});

export const insertJadwalSchema = createInsertSchema(jadwalTable).omit({ id: true });
export type InsertJadwal = z.infer<typeof insertJadwalSchema>;
export type Jadwal = typeof jadwalTable.$inferSelect;
