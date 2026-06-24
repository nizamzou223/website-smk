import { useState } from "react";
import { useLocation } from "wouter";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { GraduationCap, Lock, User, AlertCircle } from "lucide-react";
import { Link } from "wouter";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const [, setLocation] = useLocation();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(username, password);
      // Redirect based on role (will be handled by App.tsx after user loads)
      setLocation("/");
    } catch (err: any) {
      setError("Username atau password salah. Silakan coba lagi.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex">
      {/* Left panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-secondary text-secondary-foreground flex-col justify-between p-12">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
            <GraduationCap className="w-6 h-6 text-white" />
          </div>
          <div>
            <div className="font-bold text-sm">SMK Negeri 1 Slawi</div>
            <div className="text-xs opacity-70">Kabupaten Tegal, Jawa Tengah</div>
          </div>
        </div>
        <div>
          <h2 className="text-3xl font-bold leading-tight mb-4">
            Sistem Informasi<br />Akademik SMKN 1 Slawi
          </h2>
          <p className="text-sm opacity-80 leading-relaxed max-w-sm">
            Portal terpadu untuk siswa mengakses informasi akademik, jadwal pelajaran, nilai, dan materi pembelajaran secara digital.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-4">
            {[
              { label: "Siswa Aktif", value: "564+" },
              { label: "Program Keahlian", value: "5" },
              { label: "Guru & Staff", value: "80+" },
              { label: "Mitra Industri", value: "120+" },
            ].map(stat => (
              <div key={stat.label} className="bg-white/10 rounded-lg p-3">
                <div className="text-2xl font-bold">{stat.value}</div>
                <div className="text-xs opacity-70 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
        <p className="text-xs opacity-50">&copy; {new Date().getFullYear()} SMK Negeri 1 Slawi</p>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center p-6 bg-background">
        <div className="w-full max-w-sm">
          <div className="lg:hidden flex items-center gap-2 mb-8 justify-center">
            <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center">
              <GraduationCap className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-sm">SMK Negeri 1 Slawi</span>
          </div>

          <div className="mb-8">
            <h1 className="text-2xl font-bold text-foreground mb-1">Selamat Datang</h1>
            <p className="text-muted-foreground text-sm">Masukkan kredensial Anda untuk mengakses portal.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4" data-testid="form-login">
            {error && (
              <div className="flex items-center gap-2 p-3 bg-destructive/10 text-destructive text-sm rounded-lg">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}
            <div className="space-y-1.5">
              <Label htmlFor="username" className="text-sm">Username</Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="username"
                  type="text"
                  placeholder="Masukkan username"
                  value={username}
                  onChange={e => setUsername(e.target.value)}
                  className="pl-9"
                  required
                  data-testid="input-username"
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="password" className="text-sm">Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="password"
                  type="password"
                  placeholder="Masukkan password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className="pl-9"
                  required
                  data-testid="input-password"
                />
              </div>
            </div>
            <Button type="submit" className="w-full" disabled={loading} data-testid="button-submit">
              {loading ? "Memproses..." : "Masuk"}
            </Button>
          </form>

          <div className="mt-6 p-3 bg-muted rounded-lg">
            <p className="text-xs text-muted-foreground font-medium mb-1">Akun Demo:</p>
            <p className="text-xs text-muted-foreground">Admin: <span className="font-mono">admin / admin123</span></p>
            <p className="text-xs text-muted-foreground">Siswa: <span className="font-mono">budi2022 / siswa123</span></p>
          </div>

          <div className="mt-6 text-center">
            <Link href="/" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              Kembali ke Beranda
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
