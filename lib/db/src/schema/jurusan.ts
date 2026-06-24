import { pgTable, text, serial, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const jurusanTable = pgTable("jurusan", {
  id: serial("id").primaryKey(),
  nama: text("nama").notNull(),
  kode: text("kode").notNull(),
  deskripsi: text("deskripsi").notNull(),
  prospekKerja: text("prospek_kerja").notNull(),
  gambar: text("gambar"),
  kurikulum: text("kurikulum"),
  jumlahSiswa: integer("jumlah_siswa").default(0),
});

export const insertJurusanSchema = createInsertSchema(jurusanTable).omit({ id: true });
export type InsertJurusan = z.infer<typeof insertJurusanSchema>;
export type Jurusan = typeof jurusanTable.$inferSelect;
