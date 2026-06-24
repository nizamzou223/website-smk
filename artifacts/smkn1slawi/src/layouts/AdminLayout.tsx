import { Link, useLocation } from "wouter";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { GraduationCap, LayoutDashboard, Newspaper, Image, BookOpen, Users, GraduationCap as JurusanIcon, LogOut, ChevronRight, Menu, User, Settings } from "lucide-react";
import { useState } from "react";

const navItems = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/berita", label: "Manajemen Berita", icon: Newspaper },
  { href: "/admin/galeri", label: "Manajemen Galeri", icon: Image },
  { href: "/admin/jurusan", label: "Manajemen Jurusan", icon: JurusanIcon },
  { href: "/admin/siswa", label: "Manajemen Siswa", icon: Users },
  { href: "/admin/akademik", label: "Manajemen Akademik", icon: BookOpen },
];

export function AdminLayout({ children }: { children: React.ReactNode }) {
  const { user, logout } = useAuth();
  const [location] = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-muted/30 flex">
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-secondary text-secondary-foreground flex flex-col transition-transform duration-200 ${sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}>
        <div className="p-4 border-b border-white/10 flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <GraduationCap className="w-4 h-4 text-white" />
          </div>
          <div>
            <div className="text-xs font-bold">Dashboard Admin</div>
            <div className="text-xs opacity-60">SMKN 1 Slawi</div>
          </div>
        </div>

        <div className="p-3 border-b border-white/10">
          <div className="flex items-center gap-2 p-2 rounded-lg bg-white/10">
            <div className="w-8 h-8 rounded-full bg-primary/30 flex items-center justify-center flex-shrink-0">
              <User className="w-4 h-4 text-primary" />
            </div>
            <div className="min-w-0">
              <div className="text-xs font-semibold truncate" data-testid="text-admin-name">{user?.nama}</div>
              <div className="text-xs opacity-60">Administrator</div>
            </div>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto p-3 space-y-1">
          {navItems.map(item => {
            const isActive = location === item.href;
            return (
              <Link key={item.href} href={item.href} onClick={() => setSidebarOpen(false)}>
                <div className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-colors ${isActive ? "bg-primary text-white" : "text-secondary-foreground/80 hover:bg-white/10 hover:text-white"}`} data-testid={`nav-${item.label}`}>
                  <item.icon className="w-4 h-4 flex-shrink-0" />
                  <span className="flex-1 text-sm">{item.label}</span>
                  {isActive && <ChevronRight className="w-3 h-3" />}
                </div>
              </Link>
            );
          })}
        </nav>

        <div className="p-3 border-t border-white/10 space-y-1">
          <Link href="/">
            <div className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-secondary-foreground/70 hover:bg-white/10 transition-colors">
              <GraduationCap className="w-4 h-4" /> Lihat Website
            </div>
          </Link>
          <Button variant="ghost" size="sm" className="w-full justify-start gap-2 text-secondary-foreground/70 hover:text-red-300 hover:bg-white/10" onClick={logout} data-testid="btn-logout">
            <LogOut className="w-4 h-4" /> Keluar
          </Button>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="bg-white border-b border-border px-4 h-14 flex items-center gap-3 sticky top-0 z-30">
          <button className="lg:hidden p-1.5 rounded-md hover:bg-muted" onClick={() => setSidebarOpen(true)} data-testid="btn-menu">
            <Menu className="w-5 h-5" />
          </button>
          <span className="text-xs font-medium text-foreground ml-1">Admin Panel</span>
        </header>
        <main className="flex-1 p-4 sm:p-6">{children}</main>
      </div>
    </div>
  );
}
