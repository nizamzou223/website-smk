import { useRoute, Link } from "wouter";
import { useGetBerita, getGetBeritaQueryKey } from "@workspace/api-client-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Calendar, User, ChevronLeft } from "lucide-react";

function formatTanggal(iso: string) {
  return new Date(iso).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
}

export default function BeritaDetail() {
  const [, params] = useRoute("/berita/:id");
  const id = Number(params?.id);
  const { data: berita, isLoading } = useGetBerita(id, {
    query: { enabled: !!id, queryKey: getGetBeritaQueryKey(id) },
  });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Link href="/berita">
          <Button variant="ghost" size="sm" className="mb-6 -ml-2 gap-1">
            <ChevronLeft className="w-4 h-4" /> Kembali
          </Button>
        </Link>

        {isLoading ? (
          <div className="space-y-4">
            <Skeleton className="h-8 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-64 w-full" />
          </div>
        ) : berita ? (
          <article>
            <div className="mb-4 flex items-center gap-2 flex-wrap">
              <Badge variant="outline" className="capitalize">{berita.kategori}</Badge>
              {berita.featured && <Badge>Unggulan</Badge>}
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-foreground leading-tight mb-4" data-testid="text-berita-judul">{berita.judul}</h1>
            <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6 pb-6 border-b border-border">
              <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" />{formatTanggal(berita.tanggal)}</span>
              <span className="flex items-center gap-1.5"><User className="w-4 h-4" />{berita.penulis}</span>
            </div>
            {berita.gambar && (
              <div className="rounded-xl overflow-hidden mb-6 bg-muted">
                <img src={berita.gambar} alt={berita.judul} className="w-full object-cover max-h-80" />
              </div>
            )}
            <div className="prose prose-sm max-w-none text-muted-foreground leading-relaxed">
              {berita.konten.split("\n").map((p, i) => p && <p key={i}>{p}</p>)}
            </div>
          </article>
        ) : (
          <div className="text-center py-16 text-muted-foreground">Berita tidak ditemukan.</div>
        )}
      </div>
      <Footer />
    </div>
  );
}
