import { useGetPengumumanSiswa } from "@workspace/api-client-react";
import { PortalLayout } from "@/layouts/PortalLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Bell, Calendar } from "lucide-react";

function formatTanggal(iso: string) {
  return new Date(iso).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
}

export default function PortalPengumuman() {
  const { data: pengumuman, isLoading } = useGetPengumumanSiswa();

  return (
    <PortalLayout>
      <h1 className="text-xl font-bold text-foreground mb-6">Pengumuman</h1>

      {isLoading ? (
        <div className="space-y-3">{[...Array(4)].map((_, i) => <Skeleton key={i} className="h-24 rounded-xl" />)}</div>
      ) : pengumuman?.length === 0 ? (
        <div className="text-center py-12 text-muted-foreground">
          <Bell className="w-10 h-10 mx-auto mb-2 opacity-30" />
          Tidak ada pengumuman.
        </div>
      ) : (
        <div className="space-y-3">
          {pengumuman?.map(p => (
            <Card key={p.id} className={`border-l-4 ${p.penting ? "border-l-destructive" : "border-l-primary"}`} data-testid={`pengumuman-item-${p.id}`}>
              <CardContent className="p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      {p.penting && <Badge variant="destructive" className="text-xs">Penting</Badge>}
                      <Badge variant="outline" className="text-xs">{p.penerima}</Badge>
                    </div>
                    <h3 className="font-semibold text-foreground text-sm" data-testid={`pengumuman-judul-${p.id}`}>{p.judul}</h3>
                    <p className="text-xs text-muted-foreground mt-0.5 flex items-center gap-1">
                      <Calendar className="w-3 h-3" /> {formatTanggal(p.tanggal)}
                    </p>
                    {p.isi && <p className="text-sm text-muted-foreground mt-2 leading-relaxed">{p.isi}</p>}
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
