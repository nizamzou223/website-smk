import { useState } from "react";
import { useListJurusan, useCreateJurusan, useDeleteJurusan, getListJurusanQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { AdminLayout } from "@/layouts/AdminLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Plus, Trash2, GraduationCap, Users } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function AdminJurusan() {
  const qc = useQueryClient();
  const { toast } = useToast();
  const { data: jurusanList, isLoading } = useListJurusan({ query: { queryKey: getListJurusanQueryKey() } });
  const createMutation = useCreateJurusan();
  const deleteMutation = useDeleteJurusan();

  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ nama: "", kode: "", deskripsi: "", prospekKerja: "", kurikulum: "" });

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    try {
      await createMutation.mutateAsync({ data: form });
      qc.invalidateQueries({ queryKey: getListJurusanQueryKey() });
      toast({ title: "Jurusan berhasil ditambahkan" });
      setOpen(false);
      setForm({ nama: "", kode: "", deskripsi: "", prospekKerja: "", kurikulum: "" });
    } catch {
      toast({ title: "Gagal menambahkan jurusan", variant: "destructive" });
    }
  }

  async function handleDelete(id: number) {
    if (!confirm("Hapus jurusan ini?")) return;
    try {
      await deleteMutation.mutateAsync({ id });
      qc.invalidateQueries({ queryKey: getListJurusanQueryKey() });
      toast({ title: "Jurusan dihapus" });
    } catch {
      toast({ title: "Gagal menghapus", variant: "destructive" });
    }
  }

  return (
    <AdminLayout>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-foreground">Manajemen Jurusan</h1>
          <p className="text-muted-foreground text-sm">Kelola program keahlian sekolah</p>
        </div>
        <Button size="sm" onClick={() => setOpen(true)} className="gap-2" data-testid="btn-tambah-jurusan">
          <Plus className="w-4 h-4" /> Tambah Jurusan
        </Button>
      </div>

      {isLoading ? (
        <div className="space-y-3">{[...Array(3)].map((_, i) => <Skeleton key={i} className="h-24 rounded-xl" />)}</div>
      ) : (
        <div className="space-y-3">
          {jurusanList?.map(j => (
            <Card key={j.id} data-testid={`jurusan-item-${j.id}`}>
              <CardContent className="p-4 flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <GraduationCap className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <Badge variant="secondary" className="text-xs">{j.kode}</Badge>
                  </div>
                  <h3 className="font-semibold text-foreground text-sm">{j.nama}</h3>
                  <p className="text-xs text-muted-foreground line-clamp-1 mt-0.5">{j.deskripsi}</p>
                  <div className="flex items-center gap-1 mt-1 text-xs text-muted-foreground">
                    <Users className="w-3 h-3" />{j.jumlahSiswa} siswa
                  </div>
                </div>
                <Button
                  variant="ghost" size="icon"
                  className="text-muted-foreground hover:text-destructive flex-shrink-0"
                  onClick={() => handleDelete(j.id)}
                  data-testid={`btn-hapus-jurusan-${j.id}`}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader><DialogTitle>Tambah Jurusan</DialogTitle></DialogHeader>
          <form onSubmit={handleCreate} className="space-y-4" data-testid="form-tambah-jurusan">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label>Nama Jurusan *</Label>
                <Input value={form.nama} onChange={e => setForm(p => ({...p, nama: e.target.value}))} required placeholder="Teknik Komputer dan Jaringan" />
              </div>
              <div className="space-y-1.5">
                <Label>Kode *</Label>
                <Input value={form.kode} onChange={e => setForm(p => ({...p, kode: e.target.value}))} required placeholder="TKJ" maxLength={10} />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label>Deskripsi</Label>
              <Textarea value={form.deskripsi} onChange={e => setForm(p => ({...p, deskripsi: e.target.value}))} placeholder="Deskripsi program keahlian..." rows={3} />
            </div>
            <div className="space-y-1.5">
              <Label>Prospek Kerja</Label>
              <Input value={form.prospekKerja} onChange={e => setForm(p => ({...p, prospekKerja: e.target.value}))} placeholder="Network Engineer, IT Support, ..." />
            </div>
            <div className="space-y-1.5">
              <Label>Kurikulum / Mata Pelajaran</Label>
              <Input value={form.kurikulum} onChange={e => setForm(p => ({...p, kurikulum: e.target.value}))} placeholder="Jaringan Komputer, Pemrograman, ..." />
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
