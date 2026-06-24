import { Router } from "express";
import { db, siswaTable, jurusanTable, beritaTable, galeriTable, pengumumanTable } from "@workspace/db";
import { count, desc, eq } from "drizzle-orm";

const router = Router();

router.get("/stats/dashboard", async (req, res) => {
  const [{ totalSiswa }] = await db.select({ totalSiswa: count() }).from(siswaTable);
  const [{ totalJurusan }] = await db.select({ totalJurusan: count() }).from(jurusanTable);
  const [{ totalBerita }] = await db.select({ totalBerita: count() }).from(beritaTable);
  const [{ totalGaleri }] = await db.select({ totalGaleri: count() }).from(galeriTable);

  const beritaTerbaru = await db.select().from(beritaTable).orderBy(desc(beritaTable.tanggal)).limit(5);
  const pengumumanTerbaru = await db.select().from(pengumumanTable).orderBy(desc(pengumumanTable.tanggal)).limit(5);

  // Siswa per jurusan
  const allSiswa = await db.select().from(siswaTable);
  const allJurusan = await db.select().from(jurusanTable);
  const jurusanMap = Object.fromEntries(allJurusan.map(j => [j.id, j.nama]));
  const siswaCount: Record<string, number> = {};
  for (const s of allSiswa) {
    const nama = jurusanMap[s.jurusanId] ?? "Lainnya";
    siswaCount[nama] = (siswaCount[nama] ?? 0) + 1;
  }
  const siswaPerJurusan = Object.entries(siswaCount).map(([jurusan, jumlah]) => ({ jurusan, jumlah }));

  res.json({
    totalSiswa,
    totalJurusan,
    totalBerita,
    totalGaleri,
    beritaTerbaru: beritaTerbaru.map(b => ({
      id: b.id, judul: b.judul, konten: b.konten, ringkasan: b.ringkasan ?? null,
      kategori: b.kategori, gambar: b.gambar ?? null,
      tanggal: b.tanggal?.toISOString?.() ?? b.tanggal, penulis: b.penulis, featured: b.featured ?? false,
    })),
    pengumumanTerbaru: pengumumanTerbaru.map(p => ({
      id: p.id, judul: p.judul, isi: p.isi,
      tanggal: p.tanggal?.toISOString?.() ?? p.tanggal, penerima: p.penerima, penting: p.penting ?? false,
    })),
    siswaPerJurusan,
  });
});

export default router;
