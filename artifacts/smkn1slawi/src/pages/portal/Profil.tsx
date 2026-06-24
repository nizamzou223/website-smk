import { useGetSiswaProfil } from "@workspace/api-client-react";
import { PortalLayout } from "@/layouts/PortalLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { User } from "lucide-react";

export default function PortalProfil() {
  const { data: profil, isLoading } = useGetSiswaProfil();

  return (
    <PortalLayout>
      <div className="max-w-2xl">
        <h1 className="text-xl font-bold text-foreground mb-6">Profil Saya</h1>

        {isLoading ? (
          <div className="space-y-4"><Skeleton className="h-48 rounded-xl" /><Skeleton className="h-32 rounded-xl" /></div>
        ) : profil ? (
          <div className="space-y-4">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <User className="w-8 h-8 text-primary" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-foreground" data-testid="text-nama">{profil.nama}</h2>
                    <p className="text-muted-foreground text-sm">{profil.nis}</p>
                    <Badge className="mt-2">{profil.jurusan}</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold text-foreground text-sm mb-4">Informasi Akademik</h3>
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { label: "NIS", value: profil.nis },
                    { label: "Nama Lengkap", value: profil.nama },
                    { label: "Kelas", value: profil.kelas },
                    { label: "Angkatan", value: String(profil.angkatan) },
                    { label: "Program Keahlian", value: profil.jurusan },
                    { label: "Email", value: profil.email ?? "—" },
                  ].map(item => (
                    <div key={item.label}>
                      <dt className="text-xs text-muted-foreground">{item.label}</dt>
                      <dd className="text-sm font-medium text-foreground mt-0.5" data-testid={`profil-${item.label}`}>{item.value || "—"}</dd>
                    </div>
                  ))}
                </dl>
              </CardContent>
            </Card>
          </div>
        ) : (
          <div className="text-center py-12 text-muted-foreground">Data profil tidak ditemukan.</div>
        )}
      </div>
    </PortalLayout>
  );
}
