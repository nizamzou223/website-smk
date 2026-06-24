import { Router } from "express";
import { db, siswaTable, nilaiTable, jadwalTable, materiTable, pengumumanTable, jurusanTable, usersTable } from "@workspace/db";
import { eq, count } from "drizzle-orm";
import { CreateSiswaBody, UpdateSiswaBody, UpdateSiswaParams, DeleteSiswaParams, CreateNilaiBody, CreateJadwalBody, CreateMateriBody, CreatePengumumanBody } from "@workspace/api-zod";

const router = Router();

// List semua siswa
router.get("/admin/siswa", async (req, res) => {
  const all = await db.select().from(siswaTable);
  const jurusans = await db.select().from(jurusanTable);
  const jurusanMap = Object.fromEntries(jurusans.map(j => [j.id, j.nama]));
  res.json(all.map(s => ({
    id: s.id,
    nis: s.nis,
    nama: s.nama,
    kelas: s.kelas,
    jurusan: jurusanMap[s.jurusanId] ?? "",
    angkatan: s.angkatan,
    email: s.email ?? null,
    telepon: s.telepon ?? null,
    alamat: s.alamat ?? null,
    foto: s.foto ?? null,
  })));
});

// Tambah siswa baru
router.post("/admin/siswa", async (req, res) => {
  const parsed = CreateSiswaBody.safeParse(req.body);
  if (!parsed.success) { res.status(400).json({ error: "Input tidak valid", details: parsed.error }); return; }
  const { username, password, ...siswaData } = parsed.data;
  const [jurusan] = await db.select().from(jurusanTable).where(eq(jurusanTable.id, siswaData.jurusanId));
  const [siswa] = await db.insert(siswaTable).values(siswaData).returning();
  // Buat akun user untuk siswa
  await db.insert(usersTable).values({
    username,
    password,
    role: "siswa",
    nama: siswaData.nama,
    siswaId: siswa.id,
  });
  res.status(201).json({
    id: siswa.id,
    nis: siswa.nis,
    nama: siswa.nama,
    kelas: siswa.kelas,
    jurusan: jurusan?.nama ?? "",
    angkatan: siswa.angkatan,
    email: siswa.email ?? null,
    telepon: siswa.telepon ?? null,
    alamat: siswa.alamat ?? null,
    foto: siswa.foto ?? null,
  });
});

// Update siswa
router.patch("/admin/siswa/:id", async (req, res) => {
  const params = UpdateSiswaParams.safeParse({ id: Number(req.params.id) });
  if (!params.success) { res.status(400).json({ error: "ID tidak valid" }); return; }
  const body = UpdateSiswaBody.safeParse(req.body);
  if (!body.success) { res.status(400).json({ error: "Input tidak valid" }); return; }
  const { jurusanId, ...rest } = body.data;
  const updateData: any = { ...rest };
  if (jurusanId !== undefined) updateData.jurusanId = jurusanId;
  const [updated] = await db.update(siswaTable).set(updateData).where(eq(siswaTable.id, params.data.id)).returning();
  if (!updated) { res.status(404).json({ error: "Siswa tidak ditemukan" }); return; }
  const [jurusan] = await db.select().from(jurusanTable).where(eq(jurusanTable.id, updated.jurusanId));
  res.json({
    id: updated.id,
    nis: updated.nis,
    nama: updated.nama,
    kelas: updated.kelas,
    jurusan: jurusan?.nama ?? "",
    angkatan: updated.angkatan,
    email: updated.email ?? null,
    telepon: updated.telepon ?? null,
    alamat: updated.alamat ?? null,
    foto: updated.foto ?? null,
  });
});

// Hapus siswa
router.delete("/admin/siswa/:id", async (req, res) => {
  const params = DeleteSiswaParams.safeParse({ id: Number(req.params.id) });
  if (!params.success) { res.status(400).json({ error: "ID tidak valid" }); return; }
  await db.delete(siswaTable).where(eq(siswaTable.id, params.data.id));
  res.status(204).send();
});

// Tambah nilai
router.post("/admin/nilai", async (req, res) => {
  const parsed = CreateNilaiBody.safeParse(req.body);
  if (!parsed.success) { res.status(400).json({ error: "Input tidak valid" }); return; }
  const nilaiAkhir = (parseFloat(String(parsed.data.nilaiHarian)) * 0.3 + parseFloat(String(parsed.data.nilaiUTS)) * 0.3 + parseFloat(String(parsed.data.nilaiUAS)) * 0.4);
  let predikat = "D";
  if (nilaiAkhir >= 90) predikat = "A";
  else if (nilaiAkhir >= 80) predikat = "B";
  else if (nilaiAkhir >= 70) predikat = "C";
  const [created] = await db.insert(nilaiTable).values({ ...parsed.data, nilaiAkhir: nilaiAkhir.toFixed(2), predikat }).returning();
  res.status(201).json({
    id: created.id,
    mataPelajaran: created.mataPelajaran,
    nilaiHarian: parseFloat(created.nilaiHarian as string),
    nilaiUTS: parseFloat(created.nilaiUTS as string),
    nilaiUAS: parseFloat(created.nilaiUAS as string),
    nilaiAkhir: created.nilaiAkhir ? parseFloat(created.nilaiAkhir as string) : null,
    semester: created.semester,
    tahunAjaran: created.tahunAjaran,
    predikat: created.predikat ?? null,
  });
});

// Tambah jadwal
router.post("/admin/jadwal", async (req, res) => {
  const parsed = CreateJadwalBody.safeParse(req.body);
  if (!parsed.success) { res.status(400).json({ error: "Input tidak valid" }); return; }
  const [created] = await db.insert(jadwalTable).values(parsed.data).returning();
  res.status(201).json({
    id: created.id,
    hari: created.hari,
    jamMulai: created.jamMulai,
    jamSelesai: created.jamSelesai,
    mataPelajaran: created.mataPelajaran,
    guru: created.guru,
    ruangan: created.ruangan,
    kelas: created.kelas,
  });
});

// Upload materi
router.post("/admin/materi", async (req, res) => {
  const parsed = CreateMateriBody.safeParse(req.body);
  if (!parsed.success) { res.status(400).json({ error: "Input tidak valid" }); return; }
  const [created] = await db.insert(materiTable).values(parsed.data).returning();
  res.status(201).json({
    id: created.id,
    judul: created.judul,
    mataPelajaran: created.mataPelajaran,
    guru: created.guru,
    tanggal: created.tanggal?.toISOString?.() ?? created.tanggal,
    fileUrl: created.fileUrl,
    tipe: created.tipe,
    deskripsi: created.deskripsi ?? null,
  });
});

// Buat pengumuman
router.post("/admin/pengumuman", async (req, res) => {
  const parsed = CreatePengumumanBody.safeParse(req.body);
  if (!parsed.success) { res.status(400).json({ error: "Input tidak valid" }); return; }
  const [created] = await db.insert(pengumumanTable).values(parsed.data).returning();
  res.status(201).json({
    id: created.id,
    judul: created.judul,
    isi: created.isi,
    tanggal: created.tanggal?.toISOString?.() ?? created.tanggal,
    penerima: created.penerima,
    penting: created.penting ?? false,
  });
});

export default router;
