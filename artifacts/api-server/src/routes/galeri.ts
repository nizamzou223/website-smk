import { Router } from "express";
import { db, galeriTable } from "@workspace/db";
import { eq, desc } from "drizzle-orm";
import { CreateGaleriBody, DeleteGaleriParams, ListGaleriQueryParams } from "@workspace/api-zod";

const router = Router();

function formatGaleri(g: any) {
  return {
    id: g.id,
    judul: g.judul,
    url: g.url,
    tipe: g.tipe,
    kategori: g.kategori,
    tanggal: g.tanggal?.toISOString?.() ?? g.tanggal,
    deskripsi: g.deskripsi ?? null,
  };
}

router.get("/galeri", async (req, res) => {
  const all = await db.select().from(galeriTable).orderBy(desc(galeriTable.tanggal));
  res.json(all.map(formatGaleri));
});

router.post("/galeri", async (req, res) => {
  const parsed = CreateGaleriBody.safeParse(req.body);
  if (!parsed.success) { res.status(400).json({ error: "Input tidak valid" }); return; }
  const [created] = await db.insert(galeriTable).values(parsed.data).returning();
  res.status(201).json(formatGaleri(created));
});

router.delete("/galeri/:id", async (req, res) => {
  const params = DeleteGaleriParams.safeParse({ id: Number(req.params.id) });
  if (!params.success) { res.status(400).json({ error: "ID tidak valid" }); return; }
  await db.delete(galeriTable).where(eq(galeriTable.id, params.data.id));
  res.status(204).send();
});

export default router;
