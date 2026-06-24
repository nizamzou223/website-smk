import { Link } from "wouter";
import { useListJurusan } from "@workspace/api-client-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { BookOpen, Users, ArrowRight } from "lucide-react";

export default function JurusanList() {
  const { data: jurusanList, isLoading } = useListJurusan();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="bg-secondary text-secondary-foreground py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Badge variant="outline" className="border-white/30 text-white/80 mb-3 text-xs">Program Keahlian</Badge>
          <h1 className="text-3xl sm:text-4xl font-bold mb-3">Jurusan / Program Keahlian</h1>
          <p className="text-base opacity-75 max-w-xl">5 program keahlian unggulan yang dirancang bersama mitra industri untuk menghasilkan lulusan siap kerja.</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(5)].map((_, i) => <Skeleton key={i} className="h-64 rounded-xl" />)}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {jurusanList?.map(j => (
              <Link key={j.id} href={`/jurusan/${j.id}`}>
                <Card className="h-full hover:shadow-lg transition-all hover:-translate-y-1 cursor-pointer group" data-testid={`card-jurusan-${j.id}`}>
                  <CardContent className="p-6">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                      <BookOpen className="w-6 h-6 text-primary" />
                    </div>
                    <Badge variant="secondary" className="text-xs mb-3">{j.kode}</Badge>
                    <h3 className="font-bold text-foreground text-base mb-2">{j.nama}</h3>
                    <p className="text-muted-foreground text-xs leading-relaxed mb-4 line-clamp-3">{j.deskripsi}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <Users className="w-3 h-3" />{j.jumlahSiswa} siswa
                      </span>
                      <span className="text-xs text-primary flex items-center gap-1 font-medium group-hover:gap-2 transition-all">
                        Detail <ArrowRight className="w-3 h-3" />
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
