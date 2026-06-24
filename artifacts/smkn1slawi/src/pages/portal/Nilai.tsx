import { useGetNilaiSiswa } from "@workspace/api-client-react";
import { PortalLayout } from "@/layouts/PortalLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { FileText } from "lucide-react";

function nilaiColor(n: number) {
  if (n >= 90) return "text-green-600 font-bold";
  if (n >= 75) return "text-blue-600 font-semibold";
  if (n >= 60) return "text-amber-600";
  return "text-red-600";
}

function predikatLabel(n: number) {
  if (n >= 90) return "A";
  if (n >= 80) return "B+";
  if (n >= 75) return "B";
  if (n >= 60) return "C";
  return "D";
}

export default function PortalNilai() {
  const { data: nilaiList, isLoading } = useGetNilaiSiswa();

  const semesterList = [...new Set(nilaiList?.map(n => n.semester))].sort();

  return (
    <PortalLayout>
      <h1 className="text-xl font-bold text-foreground mb-6">Nilai Akademik</h1>

      {isLoading ? (
        <div className="space-y-4">{[...Array(2)].map((_, i) => <Skeleton key={i} className="h-64 rounded-xl" />)}</div>
      ) : nilaiList?.length === 0 ? (
        <div className="text-center py-12 text-muted-foreground">
          <FileText className="w-10 h-10 mx-auto mb-2 opacity-30" />
          Belum ada data nilai.
        </div>
      ) : (
        <div className="space-y-6">
          {semesterList.map(semester => {
            const nilaiSemester = nilaiList?.filter(n => n.semester === semester) ?? [];
            const avgAkhir = nilaiSemester.reduce((sum, n) => sum + (n.nilaiAkhir ?? n.nilaiUAS), 0) / nilaiSemester.length;
            return (
              <Card key={semester} data-testid={`nilai-semester-${semester}`}>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-semibold flex items-center justify-between">
                    <span className="flex items-center gap-2"><FileText className="w-4 h-4 text-primary" />Semester {semester}</span>
                    <span className="text-xs text-muted-foreground">Rata-rata: <span className={nilaiColor(avgAkhir)}>{avgAkhir.toFixed(1)}</span></span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="rounded-lg overflow-hidden border border-border">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="bg-muted/50">
                          <th className="text-left px-3 py-2 text-xs text-muted-foreground font-medium">Mata Pelajaran</th>
                          <th className="text-center px-3 py-2 text-xs text-muted-foreground font-medium hidden sm:table-cell">Harian</th>
                          <th className="text-center px-3 py-2 text-xs text-muted-foreground font-medium hidden sm:table-cell">UTS</th>
                          <th className="text-center px-3 py-2 text-xs text-muted-foreground font-medium hidden sm:table-cell">UAS</th>
                          <th className="text-center px-3 py-2 text-xs text-muted-foreground font-medium">Akhir</th>
                          <th className="text-center px-3 py-2 text-xs text-muted-foreground font-medium">Grade</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border">
                        {nilaiSemester.map(n => {
                          const akhir = n.nilaiAkhir ?? n.nilaiUAS;
                          return (
                            <tr key={n.id} className="hover:bg-muted/30" data-testid={`nilai-row-${n.id}`}>
                              <td className="px-3 py-2.5 font-medium text-foreground text-sm">{n.mataPelajaran}</td>
                              <td className="px-3 py-2.5 text-center text-sm hidden sm:table-cell text-muted-foreground">{n.nilaiHarian}</td>
                              <td className="px-3 py-2.5 text-center text-sm hidden sm:table-cell text-muted-foreground">{n.nilaiUTS}</td>
                              <td className="px-3 py-2.5 text-center text-sm hidden sm:table-cell text-muted-foreground">{n.nilaiUAS}</td>
                              <td className={`px-3 py-2.5 text-center ${nilaiColor(akhir)}`}>{akhir}</td>
                              <td className="px-3 py-2.5 text-center">
                                <Badge variant="outline" className="text-xs">{n.predikat ?? predikatLabel(akhir)}</Badge>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </PortalLayout>
  );
}
