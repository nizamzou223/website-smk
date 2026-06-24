import { Router } from "express";
import { db, siswaTable, jadwalTable, nilaiTable, materiTable, pengumumanTable, jurusanTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { getUserIdFromRequest } from "./auth";
import { usersTable } from "@workspace/db";

const router = Router();

async function getSiswaId(req: any, res: any): Promise<number | null> {
  const userId = getUserIdFromRequest(req);
  if (!userId) { res.status(401).json({ error: "Tidak terautentikasi" }); return null; }
  const [user] = await db.select().from(usersTable).where(eq(usersTable.id, userId));
  if (!user || !user.siswaId) { res.status(403).json({ error: "Bukan akun siswa" }); return null; }
  return user.siswaId;
}

router.get("/siswa/profil", async (req, res) => {
  const siswaId = await getSiswaId(req, res);
  if (!siswaId) return;
  const [siswa] = await db.select().from(siswaTable).where(eq(siswaTable.id, siswaId));
  if (!siswa) { res.status(404).json({ error: "Siswa tidak ditemukan" }); return; }
  const [jurusan] = await db.select().from(jurusanTable).where(eq(jurusanTable.id, siswa.jurusanId));
  res.json({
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

router.get("/siswa/jadwal", async (req, res) => {
  const siswaId = await getSiswaId(req, res);
  if (!siswaId) return;
  const [siswa] = await db.select().from(siswaTable).where(eq(siswaTable.id, siswaId));
  if (!siswa) { res.status(404).json({ error: "Siswa tidak ditemukan" }); return; }
  const jadwals = await db.select().from(jadwalTable).where(eq(jadwalTable.kelas, siswa.kelas));
  res.json(jadwals.map(j => ({
    id: j.id,
    hari: j.hari,
    jamMulai: j.jamMulai,
    jamSelesai: j.jamSelesai,
    mataPelajaran: j.mataPelajaran,
    guru: j.guru,
    ruangan: j.ruangan,
    kelas: j.kelas,
  })));
});

router.get("/siswa/nilai", async (req, res) => {
  const siswaId = await getSiswaId(req, res);
  if (!siswaId) return;
  const nilais = await db.select().from(nilaiTable).where(eq(nilaiTable.siswaId, siswaId));
  res.json(nilais.map(n => ({
    id: n.id,
    mataPelajaran: n.mataPelajaran,
    nilaiHarian: parseFloat(n.nilaiHarian as string),
    nilaiUTS: parseFloat(n.nilaiUTS as string),
    nilaiUAS: parseFloat(n.nilaiUAS as string),
    nilaiAkhir: n.nilaiAkhir ? parseFloat(n.nilaiAkhir as string) : null,
    semester: n.semester,
    tahunAjaran: n.tahunAjaran,
    predikat: n.predikat ?? null,
  })));
});

router.get("/siswa/materi", async (req, res) => {
  const siswaId = await getSiswaId(req, res);
  if (!siswaId) return;
  const [siswa] = await db.select().from(siswaTable).where(eq(siswaTable.id, siswaId));
  if (!siswa) { res.status(404).json({ error: "Siswa tidak ditemukan" }); return; }
  const materis = await db.select().from(materiTable).where(eq(materiTable.kelas, siswa.kelas));
  res.json(materis.map(m => ({
    id: m.id,
    judul: m.judul,
    mataPelajaran: m.mataPelajaran,
    guru: m.guru,
    tanggal: m.tanggal?.toISOString?.() ?? m.tanggal,
    fileUrl: m.fileUrl,
    tipe: m.tipe,
    deskripsi: m.deskripsi ?? null,
  })));
});

router.get("/siswa/pengumuman", async (req, res) => {
  const siswaId = await getSiswaId(req, res);
  if (!siswaId) return;
  const all = await db.select().from(pengumumanTable);
  res.json(all.map(p => ({
    id: p.id,
    judul: p.judul,
    isi: p.isi,
    tanggal: p.tanggal?.toISOString?.() ?? p.tanggal,
    penerima: p.penerima,
    penting: p.penting ?? false,
  })));
});

export default router;
