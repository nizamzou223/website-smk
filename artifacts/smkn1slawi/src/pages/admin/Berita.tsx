import { useState } from "react";
import { useListBerita, useCreateBerita, useDeleteBerita, getListBeritaQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { AdminLayout } from "@/layouts/AdminLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Plus, Trash2, Newspaper, Calendar } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const KATEGORI = ["prestasi", "pengumuman", "kegiatan", "kerjasama", "umum"];

function formatTanggal(iso: string) {
  return new Date(iso).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });
}

export default function AdminBerita() {
  const qc = useQueryClient();
  const { toast } = useToast();
  const { data: beritaList, isLoading } = useListBerita(
    { limit: 50, offset: 0 },
    { query: { queryKey: getListBeritaQueryKey({ limit: 50, offset: 0 }) } }
  );
  const createMutation = useCreateBerita();
  const deleteMutation = useDeleteBerita();

  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ judul: "", konten: "", kategori: "umum", penulis: "Admin", tanggal: new Date().toISOString().slice(0, 10), ringkasan: "", gambar: "" });

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    try {
      await createMutation.mutateAsync({ data: { ...form, featured: false } });
      qc.invalidateQueries({ queryKey: getListBeritaQueryKey({ limit: 50, offset: 0 }) });
      toast({ title: "Berita berhasil ditambahkan" });
      setOpen(false);
      setForm({ judul: "", konten: "", kategori: "umum", penulis: "Admin", tanggal: new Date().toISOString().slice(0, 10), ringkasan: "", gambar: "" });
    } catch {
      toast({ title: "Gagal menambahkan berita", variant: "destructive" });
    }
  }

  async function handleDelete(id: number) {
    if (!confirm("Hapus berita ini?")) return;
    try {
      await deleteMutation.mutateAsync({ id });
      qc.invalidateQueries({ queryKey: getListBeritaQueryKey({ limit: 50, offset: 0 }) });
      toast({ title: "Berita dihapus" });
    } catch {
      toast({ title: "Gagal menghapus", variant: "destructive" });
    }
  }

  return (
    <AdminLayout>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-foreground">Manajemen Berita</h1>
          <p className="text-muted-foreground text-sm">Kelola berita dan pengumuman sekolah</p>
        </div>
        <Button size="sm" onClick={() => setOpen(true)} className="gap-2" data-testid="btn-tambah-berita">
          <Plus className="w-4 h-4" /> Tambah Berita
        </Button>
      </div>

      {isLoading ? (
        <div className="space-y-3">{[...Array(4)].map((_, i) => <Skeleton key={i} className="h-20 rounded-xl" />)}</div>
      ) : (
        <div className="space-y-3">
          {beritaList?.map(b => (
            <Card key={b.id} data-testid={`berita-item-${b.id}`}>
              <CardContent className="p-4 flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-amber-50 flex items-center justify-center flex-shrink-0">
                  <Newspaper className="w-4 h-4 text-amber-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-foreground text-sm line-clamp-1">{b.judul}</h3>
                  <div className="flex items-center gap-2 mt-1 flex-wrap">
                    <Badge variant="outline" className="text-xs capitalize">{b.kategori}</Badge>
                    {b.featured && <Badge className="text-xs">Featured</Badge>}
                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                      <Calendar className="w-3 h-3" />{formatTanggal(b.tanggal)}
                    </span>
                  </div>
                </div>
                <Button
                  variant="ghost" size="icon"
                  className="text-muted-foreground hover:text-destructive flex-shrink-0"
                  onClick={() => handleDelete(b.id)}
                  data-testid={`btn-hapus-berita-${b.id}`}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </CardContent>
            </Card>
          ))}
          {beritaList?.length === 0 && (
            <div className="text-center py-12 text-muted-foreground">
              <Newspaper className="w-10 h-10 mx-auto mb-2 opacity-30" />
              Belum ada berita.
            </div>
          )}
        </div>
      )}

      {/* Modal Tambah */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Tambah Berita</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleCreate} className="space-y-4" data-testid="form-tambah-berita">
            <div className="space-y-1.5">
              <Label>Judul *</Label>
              <Input value={form.judul} onChange={e => setForm(p => ({...p, judul: e.target.value}))} required placeholder="Judul berita" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label>Kategori</Label>
                <Select value={form.kategori} onValueChange={v => setForm(p => ({...p, kategori: v}))}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>{KATEGORI.map(k => <SelectItem key={k} value={k} className="capitalize">{k}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label>Tanggal</Label>
                <Input type="date" value={form.tanggal} onChange={e => setForm(p => ({...p, tanggal: e.target.value}))} required />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label>Penulis</Label>
              <Input value={form.penulis} onChange={e => setForm(p => ({...p, penulis: e.target.value}))} placeholder="Nama penulis" />
            </div>
            <div className="space-y-1.5">
              <Label>Ringkasan</Label>
              <Textarea value={form.ringkasan} onChange={e => setForm(p => ({...p, ringkasan: e.target.value}))} placeholder="Ringkasan singkat..." rows={2} />
            </div>
            <div className="space-y-1.5">
              <Label>Konten *</Label>
              <Textarea value={form.konten} onChange={e => setForm(p => ({...p, konten: e.target.value}))} required placeholder="Isi konten berita..." rows={5} />
            </div>
            <div className="space-y-1.5">
              <Label>URL Gambar</Label>
              <Input value={form.gambar} onChange={e => setForm(p => ({...p, gambar: e.target.value}))} placeholder="https://..." />
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>Batal</Button>
              <Button type="submit" disabled={createMutation.isPending}>{createMutation.isPending ? "Menyimpan..." : "Simpan"}</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </AdminLayout>
  );
}
