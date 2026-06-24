import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Phone, Mail, Globe, Clock } from "lucide-react";

export default function Kontak() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="bg-secondary text-secondary-foreground py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Badge variant="outline" className="border-white/30 text-white/80 mb-3 text-xs">Kontak</Badge>
          <h1 className="text-3xl sm:text-4xl font-bold mb-3">Hubungi Kami</h1>
          <p className="text-base opacity-75 max-w-xl">Silakan hubungi kami untuk informasi lebih lanjut tentang SMK Negeri 1 Slawi.</p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardContent className="p-6 space-y-5">
              <h2 className="font-bold text-foreground text-base">Informasi Kontak</h2>
              {[
                { icon: MapPin, label: "Alamat", value: "Jl. H. Agus Salim No. 69, Slawi, Kabupaten Tegal, Jawa Tengah 52411" },
                { icon: Phone, label: "Telepon", value: "(0283) 491016" },
                { icon: Mail, label: "Email", value: "info@smkn1slawi.sch.id" },
                { icon: Globe, label: "Website", value: "www.smkn1slawi.sch.id" },
                { icon: Clock, label: "Jam Operasional", value: "Senin - Sabtu: 07.00 - 15.00 WIB" },
              ].map(item => (
                <div key={item.label} className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <div className="text-xs text-muted-foreground mb-0.5">{item.label}</div>
                    <div className="text-sm text-foreground">{item.value}</div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <h2 className="font-bold text-foreground text-base mb-4">Lokasi Sekolah</h2>
              <div className="rounded-xl overflow-hidden bg-muted h-56 flex items-center justify-center border border-border">
                <div className="text-center text-muted-foreground">
                  <MapPin className="w-10 h-10 mx-auto mb-2 opacity-30" />
                  <p className="text-sm">Jl. H. Agus Salim No. 69, Slawi</p>
                  <p className="text-xs opacity-60">Kabupaten Tegal, Jawa Tengah</p>
                  <a
                    href="https://maps.google.com/?q=SMK+Negeri+1+Slawi"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-block text-xs text-primary hover:underline"
                  >
                    Buka di Google Maps
                  </a>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <Footer />
    </div>
  );
}
