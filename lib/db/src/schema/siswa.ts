import { pgTable, text, serial, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const siswaTable = pgTable("siswa", {
  id: serial("id").primaryKey(),
  nis: text("nis").notNull().unique(),
  nama: text("nama").notNull(),
  kelas: text("kelas").notNull(),
  jurusanId: integer("jurusan_id").notNull(),
  angkatan: integer("angkatan").notNull(),
  email: text("email"),
  telepon: text("telepon"),
  alamat: text("alamat"),
  foto: text("foto"),
});

export const insertSiswaSchema = createInsertSchema(siswaTable).omit({ id: true });
export type InsertSiswa = z.infer<typeof insertSiswaSchema>;
export type Siswa = typeof siswaTable.$inferSelect;
