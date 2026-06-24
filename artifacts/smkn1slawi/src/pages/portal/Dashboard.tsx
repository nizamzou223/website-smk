import { useAuth } from "@/contexts/AuthContext";
import { useGetPengumumanSiswa, useGetJadwalSiswa } from "@workspace/api-client-react";
import { PortalLayout } from "@/layouts/PortalLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Bell, Calendar, BookOpen, FileText, User, Clock } from "lucide-react";
import { Link } from "wouter";

export default function PortalDashboard() {
  const { user } = useAuth();
  const { data: pengumuman, isLoading: loadingPengumuman } = useGetPengumumanSiswa();
  const { data: jadwal, isLoading: loadingJadwal } = useGetJadwalSiswa();

  const hariIni = new Date().toLocaleDateString("id-ID", { weekday: "long" });
  const jadwalHariIni = jadwal?.filter(j => j.hari.toLowerCase() === hariIni.toLowerCase()) ?? [];

  return (
    <PortalLayout>
      {/* Greeting */}
      <div className="mb-6">
        <h1 className="text-xl font-bold text-foreground" data-testid="text-greeting">
          Selamat datang, {user?.nama?.split(" ")[0]}! 👋
        </h1>
        <p className="text-muted-foreground text-sm mt-1">
          {new Date().toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
        </p>
      </div>

      {/* Quick links */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
        {[
          { href: "/portal/profil", icon: User, label: "Profil", color: "bg-blue-50 text-blue-600" },
          { href: "/portal/jadwal", icon: Calendar, label: "Jadwal", color: "bg-green-50 text-green-600" },
          { href: "/portal/nilai", icon: FileText, label: "Nilai", color: "bg-amber-50 text-amber-600" },
          { href: "/portal/materi", icon: BookOpen, label: "Materi", color: "bg-purple-50 text-purple-600" },
        ].map(item => (
          <Link key={item.href} href={item.href}>
            <Card className="cursor-pointer hover:shadow-md transition-all hover:-translate-y-0.5 h-full" data-testid={`card-quick-${item.label}`}>
              <CardContent className="p-4 flex flex-col items-center text-center gap-2">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${item.color}`}>
                  <item.icon className="w-5 h-5" />
                </div>
                <span className="text-sm font-medium text-foreground">{item.label}</span>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Jadwal Hari Ini */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <Clock className="w-4 h-4 text-primary" />
              Jadwal Hari Ini — {hariIni}
            </CardTitle>
          </CardHeader>
          <CardContent>
            {loadingJadwal ? (
              <div className="space-y-2">
                {[...Array(3)].map((_, i) => <Skeleton key={i} className="h-12 rounded-lg" />)}
              </div>
            ) : jadwalHariIni.length === 0 ? (
              <div className="text-center py-6 text-muted-foreground text-sm">
                <Calendar className="w-8 h-8 mx-auto mb-2 opacity-30" />
                Tidak ada pelajaran hari ini
              </div>
            ) : (
              <div className="space-y-2">
                {jadwalHariIni.sort((a, b) => a.jamMulai.localeCompare(b.jamMulai)).map(j => (
                  <div key={j.id} className="flex items-center gap-3 p-3 rounded-lg bg-muted/50" data-testid={`jadwal-item-${j.id}`}>
                    <div className="text-xs text-muted-foreground font-mono w-20 flex-shrink-0">
                      {j.jamMulai} – {j.jamSelesai}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium text-foreground truncate">{j.mataPelajaran}</div>
                      <div className="text-xs text-muted-foreground">{j.guru} · {j.ruangan}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Pengumuman Terbaru */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-semibold flex items-center gap-2">
              <Bell className="w-4 h-4 text-primary" />
              Pengumuman Terbaru
            </CardTitle>
          </CardHeader>
          <CardContent>
            {loadingPengumuman ? (
              <div className="space-y-2">
                {[...Array(3)].map((_, i) => <Skeleton key={i} className="h-14 rounded-lg" />)}
              </div>
            ) : pengumuman?.length === 0 ? (
              <div className="text-center py-6 text-muted-foreground text-sm">
                <Bell className="w-8 h-8 mx-auto mb-2 opacity-30" />
                Tidak ada pengumuman
              </div>
            ) : (
              <div className="space-y-2">
                {pengumuman?.slice(0, 4).map(p => (
                  <div key={p.id} className="p-3 rounded-lg border border-border" data-testid={`pengumuman-item-${p.id}`}>
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-sm font-medium text-foreground leading-snug line-clamp-1">{p.judul}</p>
                      {p.penting && <Badge variant="destructive" className="text-xs flex-shrink-0">Penting</Badge>}
                    </div>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {new Date(p.tanggal).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" })}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </PortalLayout>
  );
}
