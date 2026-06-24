import { Router } from "express";
import { db, jurusanTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { CreateJurusanBody, UpdateJurusanBody, GetJurusanParams, UpdateJurusanParams, DeleteJurusanParams } from "@workspace/api-zod";

const router = Router();

function formatJurusan(j: any) {
  return {
    id: j.id,
    nama: j.nama,
    kode: j.kode,
    deskripsi: j.deskripsi,
    prospekKerja: j.prospekKerja,
    gambar: j.gambar ?? null,
    kurikulum: j.kurikulum ?? null,
    jumlahSiswa: j.jumlahSiswa ?? 0,
  };
}

router.get("/jurusan", async (req, res) => {
  const all = await db.select().from(jurusanTable);
  res.json(all.map(formatJurusan));
});

router.get("/jurusan/:id", async (req, res) => {
  const params = GetJurusanParams.safeParse({ id: Number(req.params.id) });
  if (!params.success) { res.status(400).json({ error: "ID tidak valid" }); return; }
  const [item] = await db.select().from(jurusanTable).where(eq(jurusanTable.id, params.data.id));
  if (!item) { res.status(404).json({ error: "Jurusan tidak ditemukan" }); return; }
  res.json(formatJurusan(item));
});

router.post("/jurusan", async (req, res) => {
  const parsed = CreateJurusanBody.safeParse(req.body);
  if (!parsed.success) { res.status(400).json({ error: "Input tidak valid" }); return; }
  const [created] = await db.insert(jurusanTable).values(parsed.data).returning();
  res.status(201).json(formatJurusan(created));
});

router.patch("/jurusan/:id", async (req, res) => {
  const params = UpdateJurusanParams.safeParse({ id: Number(req.params.id) });
  if (!params.success) { res.status(400).json({ error: "ID tidak valid" }); return; }
  const body = UpdateJurusanBody.safeParse(req.body);
  if (!body.success) { res.status(400).json({ error: "Input tidak valid" }); return; }
  const [updated] = await db.update(jurusanTable).set(body.data).where(eq(jurusanTable.id, params.data.id)).returning();
  if (!updated) { res.status(404).json({ error: "Jurusan tidak ditemukan" }); return; }
  res.json(formatJurusan(updated));
});

router.delete("/jurusan/:id", async (req, res) => {
  const params = DeleteJurusanParams.safeParse({ id: Number(req.params.id) });
  if (!params.success) { res.status(400).json({ error: "ID tidak valid" }); return; }
  await db.delete(jurusanTable).where(eq(jurusanTable.id, params.data.id));
  res.status(204).send();
});

export default router;
