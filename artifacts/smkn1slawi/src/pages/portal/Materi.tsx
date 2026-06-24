import { useGetMateriSiswa } from "@workspace/api-client-react";
import { PortalLayout } from "@/layouts/PortalLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { BookOpen, Download, FileText } from "lucide-react";

function formatTanggal(iso: string) {
  return new Date(iso).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });
}

export default function PortalMateri() {
  const { data: materiList, isLoading } = useGetMateriSiswa();

  return (
    <PortalLayout>
      <h1 className="text-xl font-bold text-foreground mb-6">Materi Pembelajaran</h1>

      {isLoading ? (
        <div className="space-y-3">{[...Array(4)].map((_, i) => <Skeleton key={i} className="h-20 rounded-xl" />)}</div>
      ) : materiList?.length === 0 ? (
        <div className="text-center py-12 text-muted-foreground">
          <BookOpen className="w-10 h-10 mx-auto mb-2 opacity-30" />
          Belum ada materi tersedia.
        </div>
      ) : (
        <div className="space-y-3">
          {materiList?.map(m => (
            <Card key={m.id} className="hover:shadow-sm transition-shadow" data-testid={`materi-item-${m.id}`}>
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <FileText className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-semibold text-foreground text-sm">{m.judul}</h3>
                        <p className="text-xs text-muted-foreground">{m.mataPelajaran} · {m.guru} · {formatTanggal(m.tanggal)}</p>
                      </div>
                      <Badge variant="outline" className="text-xs flex-shrink-0 capitalize">{m.tipe}</Badge>
                    </div>
                    {m.deskripsi && <p className="text-xs text-muted-foreground mt-1.5 line-clamp-2">{m.deskripsi}</p>}
                    {m.fileUrl && (
                      <a href={m.fileUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs text-primary hover:underline mt-2">
                        <Download className="w-3 h-3" /> Unduh Materi
                      </a>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </PortalLayout>
  );
}
