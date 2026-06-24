import { useGetDashboardStats } from "@workspace/api-client-react";
import { AdminLayout } from "@/layouts/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Users, Newspaper, Image, BookOpen, TrendingUp, GraduationCap } from "lucide-react";
import { Link } from "wouter";

export default function AdminDashboard() {
  const { data: stats, isLoading } = useGetDashboardStats();

  const cards = [
    { label: "Total Siswa", value: stats?.totalSiswa, icon: Users, href: "/admin/siswa", color: "bg-blue-50 text-blue-600" },
    { label: "Total Jurusan", value: stats?.totalJurusan, icon: GraduationCap, href: "/admin/jurusan", color: "bg-green-50 text-green-600" },
    { label: "Total Berita", value: stats?.totalBerita, icon: Newspaper, href: "/admin/berita", color: "bg-amber-50 text-amber-600" },
    { label: "Total Galeri", value: stats?.totalGaleri, icon: Image, href: "/admin/galeri", color: "bg-purple-50 text-purple-600" },
  ];

  return (
    <AdminLayout>
      <div className="mb-6">
        <h1 className="text-xl font-bold text-foreground">Dashboard Admin</h1>
        <p className="text-muted-foreground text-sm mt-1">Ringkasan data SMK Negeri 1 Slawi</p>
      </div>

      {/* Stats cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {cards.map(card => (
          <Link key={card.label} href={card.href}>
            <Card className="cursor-pointer hover:shadow-md transition-all hover:-translate-y-0.5" data-testid={`stat-card-${card.label}`}>
              <CardContent className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${card.color}`}>
                    <card.icon className="w-5 h-5" />
                  </div>
                  <TrendingUp className="w-4 h-4 text-muted-foreground opacity-40" />
                </div>
                {isLoading ? (
                  <Skeleton className="h-7 w-16 mb-1" />
                ) : (
                  <div className="text-2xl font-bold text-foreground">{card.value ?? "—"}</div>
                )}
                <div className="text-xs text-muted-foreground">{card.label}</div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {/* Quick links */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {[
          { href: "/admin/berita", label: "Kelola Berita", desc: "Tambah, edit, dan hapus berita/pengumuman.", icon: Newspaper },
          { href: "/admin/galeri", label: "Kelola Galeri", desc: "Upload dan kelola foto kegiatan sekolah.", icon: Image },
          { href: "/admin/siswa", label: "Kelola Siswa", desc: "Manajemen data siswa dan akun portal.", icon: Users },
          { href: "/admin/akademik", label: "Kelola Akademik", desc: "Tambah nilai, jadwal, dan materi pembelajaran.", icon: BookOpen },
        ].map(item => (
          <Link key={item.href} href={item.href}>
            <Card className="cursor-pointer hover:shadow-md transition-all h-full" data-testid={`quick-${item.label}`}>
              <CardContent className="p-5 flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <item.icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="font-semibold text-foreground text-sm">{item.label}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{item.desc}</div>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </AdminLayout>
  );
}
