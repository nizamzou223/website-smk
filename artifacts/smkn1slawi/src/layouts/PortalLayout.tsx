import { Link, useLocation } from "wouter";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { GraduationCap, Home, User, Calendar, BookOpen, FileText, Bell, LogOut, ChevronRight, Menu, X } from "lucide-react";
import { useState } from "react";

const navItems = [
  { href: "/portal", label: "Dashboard", icon: Home },
  { href: "/portal/profil", label: "Profil Saya", icon: User },
  { href: "/portal/jadwal", label: "Jadwal Pelajaran", icon: Calendar },
  { href: "/portal/nilai", label: "Nilai Akademik", icon: FileText },
  { href: "/portal/materi", label: "Materi Pembelajaran", icon: BookOpen },
  { href: "/portal/pengumuman", label: "Pengumuman", icon: Bell },
];

export function PortalLayout({ children }: { children: React.ReactNode }) {
  const { user, logout } = useAuth();
  const [location] = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-muted/30 flex">
      {/* Sidebar Overlay (mobile) */}
      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-white border-r border-border flex flex-col transition-transform duration-200 ${sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}>
        <div className="p-4 border-b border-border flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <GraduationCap className="w-4 h-4 text-white" />
          </div>
          <div>
            <div className="text-xs font-bold text-foreground">Portal Siswa</div>
            <div className="text-xs text-muted-foreground">SMKN 1 Slawi</div>
          </div>
        </div>

        <div className="p-3 border-b border-border">
          <div className="flex items-center gap-2 p-2 rounded-lg bg-muted/50">
            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
              <User className="w-4 h-4 text-primary" />
            </div>
            <div className="min-w-0">
              <div className="text-xs font-semibold text-foreground truncate" data-testid="text-username">{user?.nama}</div>
              <div className="text-xs text-muted-foreground">Siswa</div>
            </div>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto p-3 space-y-1">
          {navItems.map(item => {
            const isActive = location === item.href;
            return (
              <Link key={item.href} href={item.href} onClick={() => setSidebarOpen(false)}>
                <div className={`flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-colors ${isActive ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-muted"}`} data-testid={`nav-${item.label}`}>
                  <item.icon className="w-4 h-4 flex-shrink-0" />
                  <span className="flex-1 text-sm">{item.label}</span>
                  {isActive && <ChevronRight className="w-3 h-3" />}
                </div>
              </Link>
            );
          })}
        </nav>

        <div className="p-3 border-t border-border">
          <Button variant="ghost" size="sm" className="w-full justify-start gap-2 text-muted-foreground hover:text-destructive" onClick={logout} data-testid="btn-logout">
            <LogOut className="w-4 h-4" /> Keluar
          </Button>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="bg-white border-b border-border px-4 h-14 flex items-center gap-3 sticky top-0 z-30">
          <button className="lg:hidden p-1.5 rounded-md hover:bg-muted" onClick={() => setSidebarOpen(true)} data-testid="btn-menu">
            <Menu className="w-5 h-5" />
          </button>
          <Link href="/" className="text-xs text-muted-foreground hover:text-primary">SMKN 1 Slawi</Link>
          <span className="text-muted-foreground text-xs">/</span>
          <span className="text-xs font-medium text-foreground">Portal Siswa</span>
        </header>
        <main className="flex-1 p-4 sm:p-6">{children}</main>
      </div>
    </div>
  );
}
