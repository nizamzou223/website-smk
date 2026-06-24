import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Target, Eye, Building2 } from "lucide-react";

const misi = [
  "Menjalin kerjasama secara intensif dan profesional dengan industri, dunia usaha, dunia kerja (IDUKA) dan lembaga sertifikasi.",
  "Melaksanakan kegiatan belajar mengajar yang berpihak pada peserta didik secara optimal dan berorientasi pada pencapaian kompetensi.",
  "Menghasilkan peserta didik yang berprofil Pelajar Pancasila.",
  "Membekali peserta didik dengan ilmu pengetahuan dan teknologi yang sesuai perkembangan zaman.",
  "Menumbuhkan rasa peduli terhadap lingkungan agar tercipta suasana belajar yang aman dan nyaman.",
];

const fasilitas = [
  { nama: "Laboratorium Komputer", deskripsi: "8 unit lab komputer modern dengan koneksi internet berkecepatan tinggi.", icon: "🖥️" },
  { nama: "Bengkel Otomasi", deskripsi: "Bengkel teknik otomasi industri lengkap dengan PLC dan perangkat robotik.", icon: "⚙️" },
  { nama: "Perpustakaan Digital", deskripsi: "Perpustakaan modern dengan koleksi buku fisik dan akses e-book.", icon: "📚" },
  { nama: "Aula Serbaguna", deskripsi: "Aula kapasitas 600 orang untuk kegiatan akademik dan ekstrakurikuler.", icon: "🏛️" },
  { nama: "Lapangan Olahraga", deskripsi: "Lapangan basket, voli, futsal, dan lintasan lari.", icon: "⚽" },
  { nama: "Kantin & Koperasi", deskripsi: "Kantin sekolah yang bersih dan koperasi siswa yang aktif.", icon: "🏪" },
];

const strukturOrganisasi = [
  { jabatan: "Kepala Sekolah", nama: "Drs. H. Suharno, M.Pd" },
  { jabatan: "Wakasek Kurikulum", nama: "Drs. Wahyu Triatmo, M.Pd" },
  { jabatan: "Wakasek Kesiswaan", nama: "Sugiyono, S.Pd, M.M" },
  { jabatan: "Wakasek Sarana Prasarana", nama: "Drs. Agus Salim, M.Pd" },
  { jabatan: "Wakasek Humas", nama: "Budi Santoso, S.T, M.T" },
];

export default function Tentang() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="bg-secondary text-secondary-foreground py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Badge variant="outline" className="border-white/30 text-white/80 mb-3 text-xs">Tentang Kami</Badge>
          <h1 className="text-3xl sm:text-4xl font-bold mb-3">SMK Negeri 1 Slawi</h1>
          <p className="text-base opacity-75 max-w-xl">Mengenal lebih dekat profil, sejarah, visi misi, dan fasilitas sekolah kami.</p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
        {/* Sejarah */}
        <section>
          <div className="flex items-center gap-2 mb-6">
            <Building2 className="w-5 h-5 text-primary" />
            <h2 className="text-xl font-bold text-foreground">Sejarah Sekolah</h2>
          </div>
          <div className="prose prose-sm max-w-none text-muted-foreground leading-relaxed space-y-4">
            <p>
              SMK Negeri 1 Slawi berdiri sejak tahun 1967 di Kabupaten Tegal, Jawa Tengah. Sekolah ini merupakan salah satu sekolah menengah kejuruan tertua dan terkemuka di wilayah Eks-Karesidenan Pekalongan. Selama lebih dari lima dekade, SMKN 1 Slawi telah menghasilkan ribuan lulusan yang berkontribusi di berbagai sektor industri, baik di tingkat nasional maupun internasional.
            </p>
            <p>
              Berkomitmen untuk terus berkembang sesuai kebutuhan industri, sekolah ini senantiasa memperbarui kurikulum dan fasilitas pembelajaran. Kerjasama intensif dengan ratusan perusahaan mitra menjadikan SMKN 1 Slawi sebagai pilihan utama calon peserta didik di Kabupaten Tegal dan sekitarnya.
            </p>
            <p>
              Dengan semangat "Link and Match" antara pendidikan dan industri, SMKN 1 Slawi terus berinovasi untuk memastikan lulusannya siap bersaing di pasar kerja global, selaras dengan program pemerintah dalam memperkuat pendidikan vokasi Indonesia.
            </p>
          </div>
        </section>

        {/* Visi & Misi */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card className="border-l-4 border-l-primary">
            <CardContent className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <Eye className="w-5 h-5 text-primary" />
                <h2 className="text-lg font-bold text-foreground">Visi</h2>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed italic">
                "Menjadi Sekolah Kejuruan Berstandar Industri, Menghasilkan Tamatan yang Profesional, Berkarakter Pancasila Berilmu Pengetahuan Dan Teknologi Serta Berwawasan Lingkungan"
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <Target className="w-5 h-5 text-primary" />
                <h2 className="text-lg font-bold text-foreground">Misi</h2>
              </div>
              <ul className="space-y-2">
                {misi.map((m, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground text-xs leading-relaxed">{m}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </section>

        {/* Struktur Organisasi */}
        <section>
          <h2 className="text-xl font-bold text-foreground mb-6">Struktur Organisasi</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {strukturOrganisasi.map((s, i) => (
              <Card key={i} className={i === 0 ? "border-primary/30 bg-primary/5 sm:col-span-2 lg:col-span-3" : ""}>
                <CardContent className="p-4">
                  <div className="text-xs text-primary font-medium mb-1">{s.jabatan}</div>
                  <div className="font-semibold text-foreground text-sm">{s.nama}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Fasilitas */}
        <section>
          <h2 className="text-xl font-bold text-foreground mb-6">Fasilitas Sekolah</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {fasilitas.map((f, i) => (
              <Card key={i} className="hover:shadow-sm transition-shadow" data-testid={`card-fasilitas-${i}`}>
                <CardContent className="p-5">
                  <div className="text-3xl mb-3">{f.icon}</div>
                  <h3 className="font-semibold text-foreground text-sm mb-1">{f.nama}</h3>
                  <p className="text-muted-foreground text-xs leading-relaxed">{f.deskripsi}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
}
