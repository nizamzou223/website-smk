import { useState } from "react";
import { Link } from "wouter";
import { useListBerita, getListBeritaQueryKey } from "@workspace/api-client-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Calendar, ChevronRight, BookOpen } from "lucide-react";

const KATEGORI = ["semua", "prestasi", "pengumuman", "kegiatan", "kerjasama", "umum"];

function formatTanggal(iso: string) {
  return new Date(iso).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
}

export default function BeritaList() {
  const [kategori, setKategori] = useState("semua");
  const { data: beritaList, isLoading } = useListBerita(
    { limit: 20, offset: 0, ...(kategori !== "semua" ? { kategori } : {}) },
    { query: { queryKey: getListBeritaQueryKey({ limit: 20, offset: 0 }) } }
  );

  const filtered = kategori === "semua" ? beritaList : beritaList?.filter(b => b.kategori === kategori);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="bg-secondary text-secondary-foreground py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Badge variant="outline" className="border-white/30 text-white/80 mb-3 text-xs">Informasi</Badge>
          <h1 className="text-3xl sm:text-4xl font-bold mb-3">Berita & Pengumuman</h1>
          <p className="text-base opacity-75 max-w-xl">Informasi terkini, kegiatan sekolah, prestasi, dan pengumuman penting.</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Filter */}
        <div className="flex flex-wrap gap-2 mb-8">
          {KATEGORI.map(k => (
            <button
              key={k}
              onClick={() => setKategori(k)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium capitalize transition-colors ${
                kategori === k ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-muted/80"
              }`}
              data-testid={`filter-${k}`}
            >
              {k}
            </button>
          ))}
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => <Skeleton key={i} className="h-72 rounded-xl" />)}
          </div>
        ) : filtered?.length === 0 ? (
          <div className="text-center py-16 text-muted-foreground">
            <BookOpen className="w-12 h-12 mx-auto mb-3 opacity-30" />
            <p>Belum ada berita untuk kategori ini.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered?.map(b => (
              <Link key={b.id} href={`/berita/${b.id}`}>
                <Card className="h-full hover:shadow-lg transition-all hover:-translate-y-1 cursor-pointer overflow-hidden group" data-testid={`card-berita-${b.id}`}>
                  {b.gambar ? (
                    <div className="h-44 overflow-hidden">
                      <img src={b.gambar} alt={b.judul} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                    </div>
                  ) : (
                    <div className="h-32 bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center">
                      <BookOpen className="w-8 h-8 text-primary/30" />
                    </div>
                  )}
                  <CardContent className="p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="outline" className="text-xs capitalize">{b.kategori}</Badge>
                      {b.featured && <Badge className="text-xs">Unggulan</Badge>}
                    </div>
                    <h3 className="font-semibold text-foreground text-sm leading-snug mb-2 line-clamp-2">{b.judul}</h3>
                    {b.ringkasan && <p className="text-muted-foreground text-xs line-clamp-2 mb-3">{b.ringkasan}</p>}
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />{formatTanggal(b.tanggal)}
                      </span>
                      <span className="flex items-center gap-0.5 text-primary font-medium">
                        Baca <ChevronRight className="w-3 h-3" />
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
