import { useState } from "react";
import { useCreateNilai, useCreateJadwal, useCreateMateri, useCreatePengumuman, useListAdminSiswa, getListAdminSiswaQueryKey } from "@workspace/api-client-react";
import { AdminLayout } from "@/layouts/AdminLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { FileText, Calendar, BookOpen, Bell } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const HARI = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
const TAHUN_AJARAN = "2025/2026";

export default function AdminAkademik() {
  const { toast } = useToast();
  const { data: siswaList } = useListAdminSiswa({ query: { queryKey: getListAdminSiswaQueryKey() } });
  const createNilai = useCreateNilai();
  const createJadwal = useCreateJadwal();
  const createMateri = useCreateMateri();
  const createPengumuman = useCreatePengumuman();

  const [nilaiForm, setNilaiForm] = useState({
    siswaId: 1, mataPelajaran: "",
    nilaiHarian: 80, nilaiUTS: 80, nilaiUAS: 80,
    semester: 1, tahunAjaran: TAHUN_AJARAN,
  });
  const [jadwalForm, setJadwalForm] = useState({
    siswaId: 1, mataPelajaran: "", guru: "", ruangan: "",
    hari: "Senin", jamMulai: "07:00", jamSelesai: "08:30", kelas: "",
  });
  const [materiForm, setMateriForm] = useState({
    siswaId: 1, judul: "", mataPelajaran: "", guru: "",
    tipe: "pdf" as "pdf" | "video" | "link" | "dokumen",
    fileUrl: "", deskripsi: "", kelas: "",
  });
  const [pengForm, setPengForm] = useState({
    judul: "", isi: "", penerima: "semua", penting: false,
  });

  async function handleNilai(e: React.FormEvent) {
    e.preventDefault();
    try {
      await createNilai.mutateAsync({ data: nilaiForm });
      toast({ title: "Nilai berhasil ditambahkan" });
    } catch { toast({ title: "Gagal", variant: "destructive" }); }
  }

  async function handleJadwal(e: React.FormEvent) {
    e.preventDefault();
    try {
      await createJadwal.mutateAsync({ data: jadwalForm });
      toast({ title: "Jadwal berhasil ditambahkan" });
    } catch { toast({ title: "Gagal", variant: "destructive" }); }
  }

  async function handleMateri(e: React.FormEvent) {
    e.preventDefault();
    try {
      await createMateri.mutateAsync({ data: materiForm });
      toast({ title: "Materi berhasil ditambahkan" });
    } catch { toast({ title: "Gagal", variant: "destructive" }); }
  }

  async function handlePengumuman(e: React.FormEvent) {
    e.preventDefault();
    try {
      await createPengumuman.mutateAsync({ data: pengForm });
      toast({ title: "Pengumuman berhasil dikirim" });
    } catch { toast({ title: "Gagal", variant: "destructive" }); }
  }

  const SiswaSelect = ({ value, onChange }: { value: number; onChange: (v: number) => void }) => (
    <div className="space-y-1.5">
      <Label>Siswa</Label>
      <Select value={String(value)} onValueChange={v => onChange(Number(v))}>
        <SelectTrigger><SelectValue placeholder="Pilih siswa" /></SelectTrigger>
        <SelectContent>
          {siswaList?.map(s => <SelectItem key={s.id} value={String(s.id)}>{s.nama} ({s.nis})</SelectItem>)}
        </SelectContent>
      </Select>
    </div>
  );

  return (
    <AdminLayout>
      <div className="mb-6">
        <h1 className="text-xl font-bold text-foreground">Manajemen Akademik</h1>
        <p className="text-muted-foreground text-sm">Tambah nilai, jadwal, materi, dan pengumuman untuk siswa</p>
      </div>

      <Tabs defaultValue="nilai">
        <TabsList className="mb-6">
          <TabsTrigger value="nilai" className="gap-1.5"><FileText className="w-3.5 h-3.5" />Nilai</TabsTrigger>
          <TabsTrigger value="jadwal" className="gap-1.5"><Calendar className="w-3.5 h-3.5" />Jadwal</TabsTrigger>
          <TabsTrigger value="materi" className="gap-1.5"><BookOpen className="w-3.5 h-3.5" />Materi</TabsTrigger>
          <TabsTrigger value="pengumuman" className="gap-1.5"><Bell className="w-3.5 h-3.5" />Pengumuman</TabsTrigger>
        </TabsList>

        <TabsContent value="nilai">
          <Card className="max-w-lg">
            <CardHeader className="pb-3"><CardTitle className="text-sm">Tambah Nilai Siswa</CardTitle></CardHeader>
            <CardContent>
              <form onSubmit={handleNilai} className="space-y-4" data-testid="form-nilai">
                <SiswaSelect value={nilaiForm.siswaId} onChange={v => setNilaiForm(p => ({...p, siswaId: v}))} />
                <div className="space-y-1.5">
                  <Label>Mata Pelajaran *</Label>
                  <Input value={nilaiForm.mataPelajaran} onChange={e => setNilaiForm(p => ({...p, mataPelajaran: e.target.value}))} required placeholder="Matematika" />
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <div className="space-y-1.5">
                    <Label>Nilai Harian</Label>
                    <Input type="number" min={0} max={100} value={nilaiForm.nilaiHarian} onChange={e => setNilaiForm(p => ({...p, nilaiHarian: Number(e.target.value)}))} />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Nilai UTS</Label>
                    <Input type="number" min={0} max={100} value={nilaiForm.nilaiUTS} onChange={e => setNilaiForm(p => ({...p, nilaiUTS: Number(e.target.value)}))} />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Nilai UAS</Label>
                    <Input type="number" min={0} max={100} value={nilaiForm.nilaiUAS} onChange={e => setNilaiForm(p => ({...p, nilaiUAS: Number(e.target.value)}))} />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <Label>Semester</Label>
                    <Input type="number" min={1} max={6} value={nilaiForm.semester} onChange={e => setNilaiForm(p => ({...p, semester: Number(e.target.value)}))} />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Tahun Ajaran</Label>
                    <Input value={nilaiForm.tahunAjaran} onChange={e => setNilaiForm(p => ({...p, tahunAjaran: e.target.value}))} placeholder="2025/2026" />
                  </div>
                </div>
                <Button type="submit" disabled={createNilai.isPending} className="w-full">{createNilai.isPending ? "Menyimpan..." : "Tambah Nilai"}</Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="jadwal">
          <Card className="max-w-lg">
            <CardHeader className="pb-3"><CardTitle className="text-sm">Tambah Jadwal Pelajaran</CardTitle></CardHeader>
            <CardContent>
              <form onSubmit={handleJadwal} className="space-y-4" data-testid="form-jadwal">
                <SiswaSelect value={jadwalForm.siswaId} onChange={v => setJadwalForm(p => ({...p, siswaId: v}))} />
                <div className="space-y-1.5">
                  <Label>Mata Pelajaran *</Label>
                  <Input value={jadwalForm.mataPelajaran} onChange={e => setJadwalForm(p => ({...p, mataPelajaran: e.target.value}))} required placeholder="Pemrograman Web" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <Label>Guru</Label>
                    <Input value={jadwalForm.guru} onChange={e => setJadwalForm(p => ({...p, guru: e.target.value}))} placeholder="Nama guru" />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Ruangan</Label>
                    <Input value={jadwalForm.ruangan} onChange={e => setJadwalForm(p => ({...p, ruangan: e.target.value}))} placeholder="Lab Komputer 1" />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <Label>Kelas</Label>
                  <Input value={jadwalForm.kelas} onChange={e => setJadwalForm(p => ({...p, kelas: e.target.value}))} placeholder="X TKJ 1" />
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <div className="space-y-1.5">
                    <Label>Hari</Label>
                    <Select value={jadwalForm.hari} onValueChange={v => setJadwalForm(p => ({...p, hari: v}))}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>{HARI.map(h => <SelectItem key={h} value={h}>{h}</SelectItem>)}</SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-1.5">
                    <Label>Jam Mulai</Label>
                    <Input type="time" value={jadwalForm.jamMulai} onChange={e => setJadwalForm(p => ({...p, jamMulai: e.target.value}))} />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Jam Selesai</Label>
                    <Input type="time" value={jadwalForm.jamSelesai} onChange={e => setJadwalForm(p => ({...p, jamSelesai: e.target.value}))} />
                  </div>
                </div>
                <Button type="submit" disabled={createJadwal.isPending} className="w-full">{createJadwal.isPending ? "Menyimpan..." : "Tambah Jadwal"}</Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="materi">
          <Card className="max-w-lg">
            <CardHeader className="pb-3"><CardTitle className="text-sm">Tambah Materi Pembelajaran</CardTitle></CardHeader>
            <CardContent>
              <form onSubmit={handleMateri} className="space-y-4" data-testid="form-materi">
                <SiswaSelect value={materiForm.siswaId} onChange={v => setMateriForm(p => ({...p, siswaId: v}))} />
                <div className="space-y-1.5">
                  <Label>Judul Materi *</Label>
                  <Input value={materiForm.judul} onChange={e => setMateriForm(p => ({...p, judul: e.target.value}))} required placeholder="Pengenalan HTML" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <Label>Mata Pelajaran</Label>
                    <Input value={materiForm.mataPelajaran} onChange={e => setMateriForm(p => ({...p, mataPelajaran: e.target.value}))} placeholder="Pemrograman Web" />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Guru</Label>
                    <Input value={materiForm.guru} onChange={e => setMateriForm(p => ({...p, guru: e.target.value}))} placeholder="Nama guru" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <Label>Kelas</Label>
                    <Input value={materiForm.kelas} onChange={e => setMateriForm(p => ({...p, kelas: e.target.value}))} placeholder="X TKJ 1" />
                  </div>
                  <div className="space-y-1.5">
                    <Label>Tipe</Label>
                    <Select value={materiForm.tipe} onValueChange={v => setMateriForm(p => ({...p, tipe: v as "pdf" | "video" | "link" | "dokumen"}))}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        {["pdf", "video", "link", "dokumen"].map(t => <SelectItem key={t} value={t} className="capitalize">{t}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-1.5">
                  <Label>URL File</Label>
                  <Input value={materiForm.fileUrl} onChange={e => setMateriForm(p => ({...p, fileUrl: e.target.value}))} placeholder="https://..." />
                </div>
                <div className="space-y-1.5">
                  <Label>Deskripsi</Label>
                  <Textarea value={materiForm.deskripsi} onChange={e => setMateriForm(p => ({...p, deskripsi: e.target.value}))} rows={2} placeholder="Deskripsi materi..." />
                </div>
                <Button type="submit" disabled={createMateri.isPending} className="w-full">{createMateri.isPending ? "Menyimpan..." : "Tambah Materi"}</Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="pengumuman">
          <Card className="max-w-lg">
            <CardHeader className="pb-3"><CardTitle className="text-sm">Kirim Pengumuman</CardTitle></CardHeader>
            <CardContent>
              <form onSubmit={handlePengumuman} className="space-y-4" data-testid="form-pengumuman">
                <div className="space-y-1.5">
                  <Label>Judul *</Label>
                  <Input value={pengForm.judul} onChange={e => setPengForm(p => ({...p, judul: e.target.value}))} required placeholder="Judul pengumuman" />
                </div>
                <div className="space-y-1.5">
                  <Label>Penerima</Label>
                  <Input value={pengForm.penerima} onChange={e => setPengForm(p => ({...p, penerima: e.target.value}))} placeholder="semua / kelas / nama" />
                </div>
                <div className="space-y-1.5">
                  <Label>Isi Pengumuman</Label>
                  <Textarea value={pengForm.isi} onChange={e => setPengForm(p => ({...p, isi: e.target.value}))} rows={3} placeholder="Isi pengumuman..." />
                </div>
                <div className="flex items-center gap-2">
                  <input type="checkbox" id="penting" checked={pengForm.penting} onChange={e => setPengForm(p => ({...p, penting: e.target.checked}))} className="rounded" />
                  <Label htmlFor="penting" className="text-sm font-normal cursor-pointer">Tandai sebagai penting</Label>
                </div>
                <Button type="submit" disabled={createPengumuman.isPending} className="w-full">{createPengumuman.isPending ? "Mengirim..." : "Kirim Pengumuman"}</Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </AdminLayout>
  );
}
