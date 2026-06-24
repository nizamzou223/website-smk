import { Link } from "wouter";
import { useGetFeaturedBerita, useListJurusan } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowRight, Award, BookOpen, Users, Building2, ChevronRight, Calendar } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

function formatTanggal(iso: string) {
  return new Date(iso).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
}

export default function Home() {
  const { data: featuredBerita, isLoading: loadingBerita } = useGetFeaturedBerita();
  const { data: jurusanList, isLoading: loadingJurusan } = useListJurusan();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative bg-secondary text-secondary-foreground overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)", backgroundSize: "32px 32px"}} />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
          <div className="max-w-3xl">
            <Badge variant="outline" className="border-white/30 text-white/80 mb-4 text-xs">
              Sekolah Menengah Kejuruan Negeri
            </Badge>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              SMK Negeri 1<br />
              <span className="text-primary">Slawi</span>
            </h1>
            <p className="text-lg opacity-80 max-w-xl leading-relaxed mb-8">
              Menjadi Sekolah Kejuruan Berstandar Industri, menghasilkan tamatan yang profesional, berkarakter Pancasila, berilmu pengetahuan dan teknologi serta berwawasan lingkungan.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/jurusan">
                <Button size="lg" className="gap-2" data-testid="btn-hero-jurusan">
                  Lihat Program Keahlian <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link href="/tentang">
                <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10" data-testid="btn-hero-tentang">
                  Tentang Kami
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div className="border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
              {[
                { icon: Users, label: "Siswa Aktif", value: "564+" },
                { icon: BookOpen, label: "Program Keahlian", value: "5" },
                { icon: Award, label: "Mitra Industri", value: "120+" },
                { icon: Building2, label: "Tahun Berdiri", value: "1967" },
              ].map(stat => (
                <div key={stat.label} className="flex items-center gap-3" data-testid={`stat-${stat.label}`}>
                  <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <stat.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="text-xl font-bold">{stat.value}</div>
                    <div className="text-xs opacity-60">{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Program Keahlian */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">Program Keahlian</h2>
              <p className="text-muted-foreground text-sm">5 program keahlian unggulan berstandar industri</p>
            </div>
            <Link href="/jurusan">
              <Button variant="outline" size="sm" className="hidden sm:flex items-center gap-1">
                Lihat Semua <ChevronRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>

          {loadingJurusan ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[...Array(3)].map((_, i) => <Skeleton key={i} className="h-48 rounded-xl" />)}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {jurusanList?.slice(0, 6).map(j => (
                <Link key={j.id} href={`/jurusan/${j.id}`}>
                  <Card className="h-full hover:shadow-md transition-all hover:-translate-y-0.5 cursor-pointer border-border" data-testid={`card-jurusan-${j.id}`}>
                    <CardContent className="p-5">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center mb-3">
                        <BookOpen className="w-5 h-5 text-primary" />
                      </div>
                      <Badge variant="secondary" className="text-xs mb-2">{j.kode}</Badge>
                      <h3 className="font-semibold text-foreground text-sm mb-2">{j.nama}</h3>
                      <p className="text-muted-foreground text-xs leading-relaxed line-clamp-2">{j.deskripsi}</p>
                      <div className="mt-3 text-xs text-muted-foreground">{j.jumlahSiswa} siswa aktif</div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          )}

          <div className="mt-6 text-center sm:hidden">
            <Link href="/jurusan">
              <Button variant="outline" size="sm">Lihat Semua Program</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Berita Terbaru */}
      <section className="py-16 bg-muted/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">Berita Terbaru</h2>
              <p className="text-muted-foreground text-sm">Informasi dan kegiatan terkini sekolah</p>
            </div>
            <Link href="/berita">
              <Button variant="outline" size="sm" className="hidden sm:flex items-center gap-1">
                Semua Berita <ChevronRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>

          {loadingBerita ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[...Array(3)].map((_, i) => <Skeleton key={i} className="h-64 rounded-xl" />)}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {featuredBerita?.slice(0, 3).map(b => (
                <Link key={b.id} href={`/berita/${b.id}`}>
                  <Card className="h-full hover:shadow-md transition-all hover:-translate-y-0.5 cursor-pointer overflow-hidden" data-testid={`card-berita-${b.id}`}>
                    {b.gambar && (
                      <div className="h-40 overflow-hidden bg-muted">
                        <img src={b.gambar} alt={b.judul} className="w-full h-full object-cover" />
                      </div>
                    )}
                    {!b.gambar && (
                      <div className="h-32 bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center">
                        <BookOpen className="w-8 h-8 text-primary/40" />
                      </div>
                    )}
                    <CardContent className="p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge variant="outline" className="text-xs capitalize">{b.kategori}</Badge>
                        <span className="text-xs text-muted-foreground flex items-center gap-1">
                          <Calendar className="w-3 h-3" />{formatTanggal(b.tanggal)}
                        </span>
                      </div>
                      <h3 className="font-semibold text-foreground text-sm leading-snug line-clamp-2 mb-2">{b.judul}</h3>
                      {b.ringkasan && <p className="text-muted-foreground text-xs line-clamp-2">{b.ringkasan}</p>}
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Visi Misi Banner */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold mb-6">Visi Sekolah</h2>
          <p className="text-lg font-medium leading-relaxed max-w-3xl mx-auto opacity-90 italic">
            "Menjadi Sekolah Kejuruan Berstandar Industri, Menghasilkan Tamatan yang Profesional, Berkarakter Pancasila Berilmu Pengetahuan Dan Teknologi Serta Berwawasan Lingkungan"
          </p>
          <div className="mt-8">
            <Link href="/tentang">
              <Button variant="outline" className="border-white/40 text-white hover:bg-white/10">
                Selengkapnya
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
