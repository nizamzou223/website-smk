import { useState } from "react";
import { useListGaleri, useCreateGaleri, useDeleteGaleri, getListGaleriQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { AdminLayout } from "@/layouts/AdminLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Trash2, Image } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const KATEGORI = ["upacara", "akademik", "kegiatan", "prestasi", "fasilitas", "sekolah"];

export default function AdminGaleri() {
  const qc = useQueryClient();
  const { toast } = useToast();
  const { data: galeriList, isLoading } = useListGaleri(
    {},
    { query: { queryKey: getListGaleriQueryKey() } }
  );
  const createMutation = useCreateGaleri();
  const deleteMutation = useDeleteGaleri();

  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ judul: "", url: "", kategori: "kegiatan", tipe: "foto" as "foto" | "video", deskripsi: "" });

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    try {
      await createMutation.mutateAsync({ data: form });
      qc.invalidateQueries({ queryKey: getListGaleriQueryKey() });
      toast({ title: "Foto berhasil ditambahkan" });
      setOpen(false);
      setForm({ judul: "", url: "", kategori: "kegiatan", tipe: "foto", deskripsi: "" });
    } catch {
      toast({ title: "Gagal menambahkan foto", variant: "destructive" });
    }
  }

  async function handleDelete(id: number) {
    if (!confirm("Hapus foto ini?")) return;
    try {
      await deleteMutation.mutateAsync({ id });
      qc.invalidateQueries({ queryKey: getListGaleriQueryKey() });
      toast({ title: "Foto dihapus" });
    } catch {
      toast({ title: "Gagal menghapus", variant: "destructive" });
    }
  }

  return (
    <AdminLayout>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-foreground">Manajemen Galeri</h1>
          <p className="text-muted-foreground text-sm">Kelola foto kegiatan sekolah</p>
        </div>
        <Button size="sm" onClick={() => setOpen(true)} className="gap-2" data-testid="btn-tambah-galeri">
          <Plus className="w-4 h-4" /> Tambah Foto
        </Button>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {[...Array(8)].map((_, i) => <Skeleton key={i} className="aspect-square rounded-xl" />)}
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {galeriList?.map(g => (
            <div key={g.id} className="relative group rounded-xl overflow-hidden aspect-square bg-muted" data-testid={`galeri-item-${g.id}`}>
              <img src={g.url} alt={g.judul} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/60 transition-colors flex flex-col items-center justify-center gap-2 opacity-0 group-hover:opacity-100">
                <p className="text-white text-xs font-medium px-2 text-center line-clamp-2">{g.judul}</p>
                <Badge variant="outline" className="text-white border-white/50 text-xs capitalize">{g.kategori}</Badge>
                <Button
                  size="sm" variant="destructive"
                  onClick={() => handleDelete(g.id)}
                  className="gap-1 text-xs h-7"
                  data-testid={`btn-hapus-galeri-${g.id}`}
                >
                  <Trash2 className="w-3 h-3" /> Hapus
                </Button>
              </div>
            </div>
          ))}
          {galeriList?.length === 0 && (
            <div className="col-span-full text-center py-12 text-muted-foreground">
              <Image className="w-10 h-10 mx-auto mb-2 opacity-30" />
              Belum ada foto.
            </div>
          )}
        </div>
      )}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader><DialogTitle>Tambah Foto Galeri</DialogTitle></DialogHeader>
          <form onSubmit={handleCreate} className="space-y-4" data-testid="form-tambah-galeri">
            <div className="space-y-1.5">
              <Label>Judul Foto *</Label>
              <Input value={form.judul} onChange={e => setForm(p => ({...p, judul: e.target.value}))} required placeholder="Judul foto" />
            </div>
            <div className="space-y-1.5">
              <Label>URL Foto *</Label>
              <Input value={form.url} onChange={e => setForm(p => ({...p, url: e.target.value}))} required placeholder="https://..." />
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
                <Label>Tipe</Label>
                <Select value={form.tipe} onValueChange={v => setForm(p => ({...p, tipe: v as "foto" | "video"}))}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="foto">Foto</SelectItem>
                    <SelectItem value="video">Video</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-1.5">
              <Label>Keterangan</Label>
              <Input value={form.deskripsi} onChange={e => setForm(p => ({...p, deskripsi: e.target.value}))} placeholder="Keterangan singkat" />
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
