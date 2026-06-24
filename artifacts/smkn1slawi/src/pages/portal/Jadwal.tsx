import { useGetJadwalSiswa } from "@workspace/api-client-react";
import { PortalLayout } from "@/layouts/PortalLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Calendar } from "lucide-react";

const HARI = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];

export default function PortalJadwal() {
  const { data: jadwal, isLoading } = useGetJadwalSiswa();

  return (
    <PortalLayout>
      <h1 className="text-xl font-bold text-foreground mb-6">Jadwal Pelajaran</h1>

      {isLoading ? (
        <div className="space-y-4">
          {[...Array(3)].map((_, i) => <Skeleton key={i} className="h-48 rounded-xl" />)}
        </div>
      ) : (
        <div className="space-y-4">
          {HARI.map(hari => {
            const jadwalHari = jadwal?.filter(j => j.hari === hari) ?? [];
            if (jadwalHari.length === 0) return null;
            return (
              <Card key={hari} data-testid={`jadwal-hari-${hari}`}>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-semibold flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-primary" />{hari}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {jadwalHari.sort((a, b) => a.jamMulai.localeCompare(b.jamMulai)).map(j => (
                      <div key={j.id} className="flex items-center gap-3 p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors" data-testid={`jadwal-item-${j.id}`}>
                        <div className="text-xs font-mono text-muted-foreground w-24 flex-shrink-0">
                          {j.jamMulai} – {j.jamSelesai}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-medium text-foreground">{j.mataPelajaran}</div>
                          <div className="text-xs text-muted-foreground">{j.guru}</div>
                        </div>
                        <div className="text-xs text-muted-foreground hidden sm:block">{j.ruangan}</div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
          {jadwal?.length === 0 && (
            <div className="text-center py-12 text-muted-foreground">
              <Calendar className="w-10 h-10 mx-auto mb-2 opacity-30" />
              Belum ada jadwal tersedia.
            </div>
          )}
        </div>
      )}
    </PortalLayout>
  );
}
