import { useState } from "react";
import { useListGaleri, getListGaleriQueryKey } from "@workspace/api-client-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Image as ImageIcon } from "lucide-react";

const KATEGORI = ["semua", "upacara", "akademik", "kegiatan", "prestasi", "fasilitas", "sekolah"];

export default function Galeri() {
  const [kategori, setKategori] = useState("semua");
  const { data: galeriList, isLoading } = useListGaleri(
    {},
    { query: { queryKey: getListGaleriQueryKey() } }
  );
  const [selected, setSelected] = useState<string | null>(null);

  const filtered = kategori === "semua" ? galeriList : galeriList?.filter(g => g.kategori === kategori);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="bg-secondary text-secondary-foreground py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Badge variant="outline" className="border-white/30 text-white/80 mb-3 text-xs">Dokumentasi</Badge>
          <h1 className="text-3xl sm:text-4xl font-bold mb-3">Galeri Kegiatan</h1>
          <p className="text-base opacity-75 max-w-xl">Dokumentasi foto kegiatan, prestasi, dan fasilitas SMK Negeri 1 Slawi.</p>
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
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {[...Array(8)].map((_, i) => <Skeleton key={i} className="aspect-square rounded-xl" />)}
          </div>
        ) : filtered?.length === 0 ? (
          <div className="text-center py-16 text-muted-foreground">
            <ImageIcon className="w-12 h-12 mx-auto mb-3 opacity-30" />
            <p>Belum ada foto untuk kategori ini.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {filtered?.map(g => (
              <div
                key={g.id}
                className="aspect-square rounded-xl overflow-hidden bg-muted cursor-pointer relative group"
                onClick={() => setSelected(g.url)}
                data-testid={`img-galeri-${g.id}`}
              >
                <img src={g.url} alt={g.judul} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-end">
                  <div className="p-3 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                    <p className="text-xs font-medium line-clamp-1">{g.judul}</p>
                    <p className="text-xs opacity-70 capitalize">{g.kategori}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox */}
      {selected && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          <img src={selected} alt="Preview" className="max-w-full max-h-full rounded-lg object-contain" />
        </div>
      )}

      <Footer />
    </div>
  );
}
