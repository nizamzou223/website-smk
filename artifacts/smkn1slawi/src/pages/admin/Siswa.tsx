import { useState } from "react";
import { useListAdminSiswa, useCreateSiswa, useDeleteSiswa, getListAdminSiswaQueryKey, useListJurusan } from "@workspace/api-client-react";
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
import { Plus, Trash2, User, Search } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function AdminSiswa() {
  const qc = useQueryClient();
  const { toast } = useToast();
  const { data: siswaList, isLoading } = useListAdminSiswa({
    query: { queryKey: getListAdminSiswaQueryKey() }
  });
  const { data: jurusanList } = useListJurusan();
  const createMutation = useCreateSiswa();
  const deleteMutation = useDeleteSiswa();

  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState({ nis: "", nama: "", kelas: "", angkatan: new Date().getFullYear(), jurusanId: 1, username: "", password: "" });

  const filtered = siswaList?.filter(s =>
    s.nama.toLowerCase().includes(search.toLowerCase()) ||
    s.nis.toLowerCase().includes(search.toLowerCase())
  );

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    try {
      await createMutation.mutateAsync({ data: form });
      qc.invalidateQueries({ queryKey: getListAdminSiswaQueryKey() });
      toast({ title: "Siswa berhasil ditambahkan" });
      setOpen(false);
      setForm({ nis: "", nama: "", kelas: "", angkatan: new Date().getFullYear(), jurusanId: 1, username: "", password: "" });
    } catch {
      toast({ title: "Gagal menambahkan siswa", variant: "destructive" });
    }
  }

  async function handleDelete(id: number) {
    if (!confirm("Hapus data siswa ini?")) return;
    try {
      await deleteMutation.mutateAsync({ id });
      qc.invalidateQueries({ queryKey: getListAdminSiswaQueryKey() });
      toast({ title: "Data siswa dihapus" });
    } catch {
      toast({ title: "Gagal menghapus", variant: "destructive" });
    }
  }

  return (
    <AdminLayout>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-foreground">Manajemen Siswa</h1>
          <p className="text-muted-foreground text-sm">Kelola data dan akun portal siswa</p>
        </div>
        <Button size="sm" onClick={() => setOpen(true)} className="gap-2" data-testid="btn-tambah-siswa">
          <Plus className="w-4 h-4" /> Tambah Siswa
        </Button>
      </div>

      {/* Search */}
      <div className="relative mb-4">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Cari siswa (nama atau NIS)..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="pl-9"
          data-testid="input-search-siswa"
        />
      </div>

      {isLoading ? (
        <div className="space-y-3">{[...Array(4)].map((_, i) => <Skeleton key={i} className="h-16 rounded-xl" />)}</div>
      ) : (
        <div className="space-y-2">
          {filtered?.map(s => (
            <Card key={s.id} data-testid={`siswa-item-${s.id}`}>
              <CardContent className="p-3 flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <User className="w-4 h-4 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-foreground text-sm">{s.nama}</div>
                  <div className="flex items-center gap-2 mt-0.5 flex-wrap">
                    <span className="text-xs text-muted-foreground">{s.nis}</span>
                    <Badge variant="outline" className="text-xs">{s.kelas}</Badge>
                  </div>
                </div>
                <div className="text-xs text-muted-foreground hidden sm:block mr-2">{s.angkatan}</div>
                <Button
                  variant="ghost" size="icon"
                  className="text-muted-foreground hover:text-destructive flex-shrink-0"
                  onClick={() => handleDelete(s.id)}
                  data-testid={`btn-hapus-siswa-${s.id}`}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </CardContent>
            </Card>
          ))}
          {filtered?.length === 0 && (
            <div className="text-center py-12 text-muted-foreground">
              <User className="w-10 h-10 mx-auto mb-2 opacity-30" />
              Tidak ada siswa ditemukan.
            </div>
          )}
        </div>
      )}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader><DialogTitle>Tambah Siswa</DialogTitle></DialogHeader>
          <form onSubmit={handleCreate} className="space-y-4" data-testid="form-tambah-siswa">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label>NIS *</Label>
                <Input value={form.nis} onChange={e => setForm(p => ({...p, nis: e.target.value}))} required placeholder="0001" />
              </div>
              <div className="space-y-1.5">
                <Label>Angkatan</Label>
                <Input type="number" value={form.angkatan} onChange={e => setForm(p => ({...p, angkatan: Number(e.target.value)}))} min={2000} max={2030} />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label>Nama Lengkap *</Label>
              <Input value={form.nama} onChange={e => setForm(p => ({...p, nama: e.target.value}))} required placeholder="Nama lengkap siswa" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label>Kelas</Label>
                <Input value={form.kelas} onChange={e => setForm(p => ({...p, kelas: e.target.value}))} placeholder="X TKJ 1" />
              </div>
              <div className="space-y-1.5">
                <Label>Jurusan</Label>
                <Select value={String(form.jurusanId)} onValueChange={v => setForm(p => ({...p, jurusanId: Number(v)}))}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {jurusanList?.map(j => <SelectItem key={j.id} value={String(j.id)}>{j.kode} – {j.nama}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="pt-2 border-t border-border">
              <p className="text-xs text-muted-foreground mb-3">Akun Portal Siswa</p>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label>Username *</Label>
                  <Input value={form.username} onChange={e => setForm(p => ({...p, username: e.target.value}))} required placeholder="username" />
                </div>
                <div className="space-y-1.5">
                  <Label>Password *</Label>
                  <Input type="password" value={form.password} onChange={e => setForm(p => ({...p, password: e.target.value}))} required placeholder="password" />
                </div>
              </div>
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
