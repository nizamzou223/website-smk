import { Link } from "wouter";
import { GraduationCap, MapPin, Phone, Mail, Globe } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="text-sm font-bold">SMK Negeri 1 Slawi</div>
                <div className="text-xs opacity-70">Kabupaten Tegal</div>
              </div>
            </div>
            <p className="text-sm opacity-80 leading-relaxed">
              Sekolah kejuruan berstandar industri, menghasilkan tamatan yang profesional dan berkarakter Pancasila.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold text-sm mb-4 opacity-90">Navigasi</h4>
            <ul className="space-y-2 text-sm opacity-75">
              {[
                { href: "/tentang", label: "Tentang Kami" },
                { href: "/jurusan", label: "Program Keahlian" },
                { href: "/berita", label: "Berita & Pengumuman" },
                { href: "/galeri", label: "Galeri" },
                { href: "/kontak", label: "Kontak" },
              ].map(l => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:opacity-100 transition-opacity">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Portal */}
          <div>
            <h4 className="font-semibold text-sm mb-4 opacity-90">Portal</h4>
            <ul className="space-y-2 text-sm opacity-75">
              <li><Link href="/login" className="hover:opacity-100 transition-opacity">Login Siswa</Link></li>
              <li><Link href="/login" className="hover:opacity-100 transition-opacity">Login Admin</Link></li>
              <li><Link href="/portal" className="hover:opacity-100 transition-opacity">Portal Akademik</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-sm mb-4 opacity-90">Kontak</h4>
            <ul className="space-y-2 text-sm opacity-75">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>Jl. H. Agus Salim No. 69, Slawi, Kabupaten Tegal, Jawa Tengah 52411</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 flex-shrink-0" />
                <span>(0283) 491016</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 flex-shrink-0" />
                <span>info@smkn1slawi.sch.id</span>
              </li>
              <li className="flex items-center gap-2">
                <Globe className="w-4 h-4 flex-shrink-0" />
                <span>www.smkn1slawi.sch.id</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-2">
          <p className="text-xs opacity-60">&copy; {new Date().getFullYear()} SMK Negeri 1 Slawi. Semua hak dilindungi.</p>
          <p className="text-xs opacity-60">Sistem Informasi Website SMKN 1 Slawi</p>
        </div>
      </div>
    </footer>
  );
}
