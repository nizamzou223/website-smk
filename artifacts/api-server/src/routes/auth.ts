import { Router } from "express";
import { db, usersTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { LoginBody } from "@workspace/api-zod";

const router = Router();

// Simple session store in memory (for dev simplicity)
const sessions: Record<string, number> = {};

function generateToken(): string {
  return Math.random().toString(36).substring(2) + Date.now().toString(36);
}

export function getUserIdFromRequest(req: any): number | null {
  const auth = req.headers["authorization"];
  if (!auth?.startsWith("Bearer ")) return null;
  const token = auth.slice(7);
  return sessions[token] ?? null;
}

router.post("/auth/login", async (req, res) => {
  const parsed = LoginBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Input tidak valid" });
    return;
  }
  const { username, password } = parsed.data;
  const [user] = await db.select().from(usersTable).where(eq(usersTable.username, username));
  if (!user || user.password !== password) {
    res.status(401).json({ error: "Username atau password salah" });
    return;
  }
  const token = generateToken();
  sessions[token] = user.id;
  res.json({
    user: {
      id: user.id,
      username: user.username,
      role: user.role,
      nama: user.nama,
      siswaId: user.siswaId ?? null,
    },
    token,
  });
});

router.post("/auth/logout", (req, res) => {
  const auth = req.headers["authorization"];
  if (auth?.startsWith("Bearer ")) {
    const token = auth.slice(7);
    delete sessions[token];
  }
  res.json({ success: true });
});

router.get("/auth/me", async (req, res) => {
  const userId = getUserIdFromRequest(req);
  if (!userId) {
    res.status(401).json({ error: "Tidak terautentikasi" });
    return;
  }
  const [user] = await db.select().from(usersTable).where(eq(usersTable.id, userId));
  if (!user) {
    res.status(401).json({ error: "Pengguna tidak ditemukan" });
    return;
  }
  res.json({
    id: user.id,
    username: user.username,
    role: user.role,
    nama: user.nama,
    siswaId: user.siswaId ?? null,
  });
});

export default router;
