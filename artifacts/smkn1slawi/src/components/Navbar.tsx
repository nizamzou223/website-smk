import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, GraduationCap, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";

const navLinks = [
  { href: "/", label: "Beranda" },
  { href: "/tentang", label: "Tentang Kami" },
  { href: "/jurusan", label: "Jurusan" },
  { href: "/berita", label: "Berita & Pengumuman" },
  { href: "/galeri", label: "Galeri" },
  { href: "/kontak", label: "Kontak" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [location] = useLocation();
  const { user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-lg bg-primary flex items-center justify-center">
              <GraduationCap className="w-5 h-5 text-white" />
            </div>
            <div className="hidden sm:block">
              <div className="text-sm font-bold text-foreground leading-tight">SMK Negeri 1 Slawi</div>
              <div className="text-xs text-muted-foreground">Kabupaten Tegal, Jawa Tengah</div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                  location === link.href
                    ? "text-primary bg-primary/10"
                    : "text-foreground hover:text-primary hover:bg-muted"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-2">
            {user ? (
              <div className="flex items-center gap-2">
                <Link href={user.role === "admin" ? "/admin" : "/portal"}>
                  <Button variant="outline" size="sm" data-testid="btn-portal">
                    {user.role === "admin" ? "Dashboard Admin" : "Portal Siswa"}
                  </Button>
                </Link>
                <Button variant="ghost" size="sm" onClick={logout} data-testid="btn-logout">Keluar</Button>
              </div>
            ) : (
              <Link href="/login">
                <Button size="sm" data-testid="btn-login">Login Siswa / Admin</Button>
              </Link>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            className="lg:hidden p-2 rounded-md text-foreground hover:bg-muted"
            onClick={() => setOpen(!open)}
            data-testid="btn-menu-mobile"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden bg-white border-t border-border px-4 py-3 space-y-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className={`block px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                location === link.href ? "text-primary bg-primary/10" : "text-foreground hover:bg-muted"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-2 border-t border-border">
            {user ? (
              <div className="space-y-1">
                <Link href={user.role === "admin" ? "/admin" : "/portal"} onClick={() => setOpen(false)}>
                  <Button variant="outline" size="sm" className="w-full">{user.role === "admin" ? "Dashboard Admin" : "Portal Siswa"}</Button>
                </Link>
                <Button variant="ghost" size="sm" className="w-full" onClick={() => { logout(); setOpen(false); }}>Keluar</Button>
              </div>
            ) : (
              <Link href="/login" onClick={() => setOpen(false)}>
                <Button size="sm" className="w-full">Login Siswa / Admin</Button>
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
