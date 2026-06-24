import { Switch, Route, Router as WouterRouter, Redirect } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import Tentang from "@/pages/Tentang";
import JurusanList from "@/pages/JurusanList";
import JurusanDetail from "@/pages/JurusanDetail";
import BeritaList from "@/pages/BeritaList";
import BeritaDetail from "@/pages/BeritaDetail";
import Galeri from "@/pages/Galeri";
import Kontak from "@/pages/Kontak";
import Login from "@/pages/Login";
import PortalDashboard from "@/pages/portal/Dashboard";
import PortalProfil from "@/pages/portal/Profil";
import PortalJadwal from "@/pages/portal/Jadwal";
import PortalNilai from "@/pages/portal/Nilai";
import PortalMateri from "@/pages/portal/Materi";
import PortalPengumuman from "@/pages/portal/Pengumuman";
import AdminDashboard from "@/pages/admin/Dashboard";
import AdminBerita from "@/pages/admin/Berita";
import AdminGaleri from "@/pages/admin/Galeri";
import AdminJurusan from "@/pages/admin/Jurusan";
import AdminSiswa from "@/pages/admin/Siswa";
import AdminAkademik from "@/pages/admin/Akademik";

const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: 1, staleTime: 30_000 } },
});

function PrivateRoute({ component: Component, role }: { component: React.ComponentType; role?: "admin" | "siswa" }) {
  const { user, isLoading } = useAuth();
  if (isLoading) return <div className="min-h-screen flex items-center justify-center"><div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" /></div>;
  if (!user) return <Redirect to="/login" />;
  if (role && user.role !== role) return <Redirect to="/" />;
  return <Component />;
}

function Router() {
  return (
    <Switch>
      {/* Public */}
      <Route path="/" component={Home} />
      <Route path="/tentang" component={Tentang} />
      <Route path="/jurusan" component={JurusanList} />
      <Route path="/jurusan/:id" component={JurusanDetail} />
      <Route path="/berita" component={BeritaList} />
      <Route path="/berita/:id" component={BeritaDetail} />
      <Route path="/galeri" component={Galeri} />
      <Route path="/kontak" component={Kontak} />
      <Route path="/login" component={Login} />

      {/* Portal Siswa */}
      <Route path="/portal">{() => <PrivateRoute component={PortalDashboard} role="siswa" />}</Route>
      <Route path="/portal/profil">{() => <PrivateRoute component={PortalProfil} role="siswa" />}</Route>
      <Route path="/portal/jadwal">{() => <PrivateRoute component={PortalJadwal} role="siswa" />}</Route>
      <Route path="/portal/nilai">{() => <PrivateRoute component={PortalNilai} role="siswa" />}</Route>
      <Route path="/portal/materi">{() => <PrivateRoute component={PortalMateri} role="siswa" />}</Route>
      <Route path="/portal/pengumuman">{() => <PrivateRoute component={PortalPengumuman} role="siswa" />}</Route>

      {/* Admin */}
      <Route path="/admin">{() => <PrivateRoute component={AdminDashboard} role="admin" />}</Route>
      <Route path="/admin/berita">{() => <PrivateRoute component={AdminBerita} role="admin" />}</Route>
      <Route path="/admin/galeri">{() => <PrivateRoute component={AdminGaleri} role="admin" />}</Route>
      <Route path="/admin/jurusan">{() => <PrivateRoute component={AdminJurusan} role="admin" />}</Route>
      <Route path="/admin/siswa">{() => <PrivateRoute component={AdminSiswa} role="admin" />}</Route>
      <Route path="/admin/akademik">{() => <PrivateRoute component={AdminAkademik} role="admin" />}</Route>

      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <AuthProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
            <Router />
          </WouterRouter>
          <Toaster />
        </AuthProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
