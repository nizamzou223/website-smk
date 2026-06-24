# Website SMK Negeri 1 Slawi

Website lengkap SMK N 1 Slawi dengan halaman publik, portal akademik siswa, dan dashboard admin.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — jalankan API server (port 8080)
- `pnpm run typecheck` — full typecheck semua packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks & Zod schemas dari OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string, `SESSION_SECRET`

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React + Vite + Wouter (routing) + TanStack Query + Tailwind CSS v4 + shadcn/ui
- API: Express 5 (port 8080, path `/api`)
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (dari OpenAPI spec)

## Where things live

- `artifacts/smkn1slawi/` — React frontend (previewPath `/`)
- `artifacts/api-server/` — Express API server
- `artifacts/api-server/src/routes/` — semua route handlers
- `lib/api-spec/` — OpenAPI spec (source of truth untuk contract)
- `lib/api-client-react/src/generated/` — generated hooks & schemas (jangan edit manual)
- `lib/db/src/schema.ts` — Drizzle ORM schema (source of truth untuk DB)

## Architecture decisions

- Auth: token-based (in-memory sessions map). Token di localStorage key `smkn1_token`. `setAuthTokenGetter` dari api-client-react dipanggil di `main.tsx`.
- Route protection: `PrivateRoute` component di App.tsx cek role dari `useGetMe`.
- Admin: `username=admin, password=admin123`. Siswa demo: `username=budi2022, password=siswa123`.
- API contract-first: edit OpenAPI spec → jalankan codegen → pakai generated hooks.
- Siswa portal hanya bisa akses data milik siswa yang login (difilter di backend by siswaId dari session).

## Product

**Halaman Publik:**
- Beranda (`/`) — hero, statistik, jurusan, berita terbaru, visi sekolah
- Tentang Kami (`/tentang`) — sejarah, visi/misi, struktur organisasi, fasilitas
- Jurusan (`/jurusan`, `/jurusan/:id`) — 5 program keahlian dengan detail
- Berita & Pengumuman (`/berita`, `/berita/:id`) — dengan filter kategori
- Galeri (`/galeri`) — foto grid dengan lightbox dan filter kategori
- Kontak (`/kontak`) — info kontak dan lokasi sekolah

**Portal Siswa (`/portal/*`):**
- Dashboard, Profil, Jadwal Pelajaran, Nilai Akademik, Materi Pembelajaran, Pengumuman

**Admin Dashboard (`/admin/*`):**
- Dashboard stats, Manajemen Berita, Galeri, Jurusan, Siswa, Akademik (nilai/jadwal/materi/pengumuman)

## Gotchas

- `SiswaProfile.jurusan` adalah string (bukan object). Jangan akses `.nama` atau `.kode`.
- `NilaiItem` menggunakan `nilaiHarian`, `nilaiUTS`, `nilaiUAS`, `nilaiAkhir` (bukan field `nilai`).
- `MateriItem` menggunakan `fileUrl` (bukan `url`).
- `PengumumanItem` tidak punya field `kategori` atau `tanggal` dari generated types.
- `PengumumanInput` butuh field `penerima` (bukan `siswaId`).
- Jangan pakai `pnpm dev` di root — jalankan via workflows atau `pnpm --filter`.

## User preferences

_Populate as needed._

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
