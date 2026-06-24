import { Router } from "express";
import { db, beritaTable } from "@workspace/db";
import { eq, desc } from "drizzle-orm";
import { CreateBeritaBody, UpdateBeritaBody, GetBeritaParams, UpdateBeritaParams, DeleteBeritaParams, ListBeritaQueryParams } from "@workspace/api-zod";

const router = Router();

function formatBerita(b: any) {
  return {
    id: b.id,
    judul: b.judul,
    konten: b.konten,
    ringkasan: b.ringkasan ?? null,
    kategori: b.kategori,
    gambar: b.gambar ?? null,
    tanggal: b.tanggal?.toISOString?.() ?? b.tanggal,
    penulis: b.penulis,
    featured: b.featured ?? false,
  };
}

router.get("/berita", async (req, res) => {
  const parsed = ListBeritaQueryParams.safeParse(req.query);
  const limit = parsed.success ? (parsed.data.limit ?? 10) : 10;
  const offset = parsed.success ? (parsed.data.offset ?? 0) : 0;
  const all = await db.select().from(beritaTable).orderBy(desc(beritaTable.tanggal)).limit(limit).offset(offset);
  res.json(all.map(formatBerita));
});

router.get("/berita/featured", async (req, res) => {
  const all = await db.select().from(beritaTable).where(eq(beritaTable.featured, true)).orderBy(desc(beritaTable.tanggal)).limit(5);
  res.json(all.map(formatBerita));
});

router.get("/berita/:id", async (req, res) => {
  const params = GetBeritaParams.safeParse({ id: Number(req.params.id) });
  if (!params.success) { res.status(400).json({ error: "ID tidak valid" }); return; }
  const [item] = await db.select().from(beritaTable).where(eq(beritaTable.id, params.data.id));
  if (!item) { res.status(404).json({ error: "Berita tidak ditemukan" }); return; }
  res.json(formatBerita(item));
});

router.post("/berita", async (req, res) => {
  const parsed = CreateBeritaBody.safeParse(req.body);
  if (!parsed.success) { res.status(400).json({ error: "Input tidak valid" }); return; }
  const [created] = await db.insert(beritaTable).values(parsed.data).returning();
  res.status(201).json(formatBerita(created));
});

router.patch("/berita/:id", async (req, res) => {
  const params = UpdateBeritaParams.safeParse({ id: Number(req.params.id) });
  if (!params.success) { res.status(400).json({ error: "ID tidak valid" }); return; }
  const body = UpdateBeritaBody.safeParse(req.body);
  if (!body.success) { res.status(400).json({ error: "Input tidak valid" }); return; }
  const [updated] = await db.update(beritaTable).set(body.data).where(eq(beritaTable.id, params.data.id)).returning();
  if (!updated) { res.status(404).json({ error: "Berita tidak ditemukan" }); return; }
  res.json(formatBerita(updated));
});

router.delete("/berita/:id", async (req, res) => {
  const params = DeleteBeritaParams.safeParse({ id: Number(req.params.id) });
  if (!params.success) { res.status(400).json({ error: "ID tidak valid" }); return; }
  await db.delete(beritaTable).where(eq(beritaTable.id, params.data.id));
  res.status(204).send();
});

export default router;
