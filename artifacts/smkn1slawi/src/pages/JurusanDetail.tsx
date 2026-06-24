import { useRoute, Link } from "wouter";
import { useGetJurusan, getGetJurusanQueryKey } from "@workspace/api-client-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { BookOpen, Users, Briefcase, ChevronLeft, GraduationCap } from "lucide-react";

export default function JurusanDetail() {
  const [, params] = useRoute("/jurusan/:id");
  const id = Number(params?.id);
  const { data: jurusan, isLoading } = useGetJurusan(id, {
    query: { enabled: !!id, queryKey: getGetJurusanQueryKey(id) },
  });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Link href="/jurusan">
          <Button variant="ghost" size="sm" className="mb-6 -ml-2 gap-1">
            <ChevronLeft className="w-4 h-4" /> Semua Jurusan
          </Button>
        </Link>

        {isLoading ? (
          <div className="space-y-4">
            <Skeleton className="h-8 w-2/3" />
            <Skeleton className="h-4 w-1/3" />
            <Skeleton className="h-32 w-full" />
          </div>
        ) : jurusan ? (
          <div className="space-y-8">
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                <BookOpen className="w-7 h-7 text-primary" />
              </div>
              <div>
                <Badge variant="secondary" className="text-xs mb-2">{jurusan.kode}</Badge>
                <h1 className="text-2xl sm:text-3xl font-bold text-foreground">{jurusan.nama}</h1>
                <div className="flex items-center gap-1 text-muted-foreground text-sm mt-1">
                  <Users className="w-4 h-4" />{jurusan.jumlahSiswa} siswa aktif
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardContent className="p-5">
                  <div className="flex items-center gap-2 mb-3">
                    <GraduationCap className="w-4 h-4 text-primary" />
                    <h2 className="font-semibold text-foreground text-sm">Deskripsi Program</h2>
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed">{jurusan.deskripsi}</p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-5">
                  <div className="flex items-center gap-2 mb-3">
                    <Briefcase className="w-4 h-4 text-primary" />
                    <h2 className="font-semibold text-foreground text-sm">Prospek Kerja</h2>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {jurusan.prospekKerja.split(",").map((p, i) => (
                      <Badge key={i} variant="outline" className="text-xs">{p.trim()}</Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {jurusan.kurikulum && (
              <Card>
                <CardContent className="p-5">
                  <h2 className="font-semibold text-foreground text-sm mb-3">Mata Pelajaran Unggulan</h2>
                  <div className="flex flex-wrap gap-2">
                    {jurusan.kurikulum.split(",").map((k, i) => (
                      <span key={i} className="text-xs bg-muted text-muted-foreground px-3 py-1.5 rounded-full">{k.trim()}</span>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        ) : (
          <div className="text-center py-16 text-muted-foreground">Jurusan tidak ditemukan.</div>
        )}
      </div>

      <Footer />
    </div>
  );
}
