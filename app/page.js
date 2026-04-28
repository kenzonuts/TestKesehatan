import Link from "next/link";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import { features } from "@/lib/data";

export default function HomePage() {
  return (
    <div className="space-y-12 sm:space-y-16">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-50 via-white to-secondary-50 p-6 sm:p-12">
        <div className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full bg-primary/10 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-1/3 h-48 w-48 rounded-full bg-secondary/10 blur-3xl" />

        <div className="relative grid items-center gap-10 lg:grid-cols-2">
          <div className="space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary-100 bg-white px-3 py-1 text-xs font-semibold text-primary-600 shadow-soft">
              <span>🇮🇩</span> Gerakan Eliminasi Stunting & Gizi Sekolah
            </div>
            <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Tumbuh{" "}
              <span className="bg-gradient-to-r from-primary to-primary-600 bg-clip-text text-transparent">
                Tinggi
              </span>
              ,{" "}
              <span className="bg-gradient-to-r from-secondary to-secondary-500 bg-clip-text text-transparent">
                Cerdas
              </span>
              , & Sehat
            </h1>
            <p className="max-w-xl text-base text-gray-600 sm:text-lg">
              Belajar gizi seru ala Duolingo. Cek status gizi anak, ikuti modul interaktif,
              kumpulkan poin & badge — sambil mencegah stunting bareng komunitas.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Button href="/dashboard" variant="primary">
                Mulai Sekarang →
              </Button>
              <Button href="/cek-gizi" variant="secondary">
                Cek Gizi
              </Button>
              <Link
                href="/login"
                className="text-sm font-semibold text-gray-600 underline-offset-4 hover:text-primary hover:underline"
              >
                Sudah punya akun? Login
              </Link>
            </div>

            <div className="flex flex-wrap items-center gap-6 pt-4 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <span className="text-xl">👨‍👩‍👧</span> 12.500+ keluarga
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xl">🏫</span> 320+ sekolah
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xl">🏆</span> 40+ badge
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 -z-10 rounded-[2rem] bg-gradient-to-br from-primary/20 to-secondary/20 blur-2xl" />
            <div className="grid grid-cols-2 gap-4">
              <div className="animate-float space-y-4 pt-6">
                <Card className="!p-4 text-center">
                  <div className="text-3xl">🥗</div>
                  <div className="mt-2 text-xs font-bold text-gray-500">
                    Gizi Seimbang
                  </div>
                  <div className="text-base font-extrabold text-primary-600">
                    +20% Energi
                  </div>
                </Card>
                <Card className="!p-4 text-center">
                  <div className="text-3xl">🏆</div>
                  <div className="mt-2 text-xs font-bold text-gray-500">
                    Badge Unlocked
                  </div>
                  <div className="text-base font-extrabold text-secondary-500">
                    Pahlawan Protein
                  </div>
                </Card>
              </div>
              <div className="space-y-4">
                <Card className="!p-4">
                  <div className="text-xs font-bold text-gray-500">Tinggi Budi</div>
                  <div className="mt-1 text-2xl font-extrabold">124 cm</div>
                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-gray-100">
                    <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-primary-300 to-primary" />
                  </div>
                  <div className="mt-1 text-[10px] font-semibold text-primary-600">
                    Status: Normal
                  </div>
                </Card>
                <Card className="!p-4">
                  <div className="flex items-center gap-2">
                    <div className="text-2xl">🍳</div>
                    <div className="leading-tight">
                      <div className="text-xs font-bold text-gray-500">Modul</div>
                      <div className="text-sm font-extrabold">Sarapan Juara</div>
                    </div>
                  </div>
                  <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-gray-100">
                    <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-secondary-300 to-secondary" />
                  </div>
                  <div className="mt-1 text-[10px] font-semibold text-secondary-500">
                    80% selesai
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="space-y-6">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-extrabold sm:text-3xl">
              Semua yang kamu butuhkan
            </h2>
            <p className="mt-1 text-sm text-gray-600">
              Empat fitur utama untuk pertumbuhan anak yang optimal.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f) => (
            <Link key={f.title} href={f.href} className="group">
              <Card className="h-full transition group-hover:-translate-y-1 group-hover:shadow-card">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl text-2xl ${f.color}`}
                >
                  {f.emoji}
                </div>
                <h3 className="mt-4 text-lg font-extrabold">{f.title}</h3>
                <p className="mt-1 text-sm text-gray-600">{f.desc}</p>
                <div className="mt-4 text-sm font-semibold text-primary-600">
                  Buka →
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="rounded-3xl bg-gray-50 p-6 sm:p-10">
        <h2 className="text-2xl font-extrabold sm:text-3xl">Cara kerjanya</h2>
        <p className="mt-1 text-sm text-gray-600">3 langkah mudah memulai.</p>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {[
            {
              num: "01",
              title: "Cek Status Gizi",
              desc: "Masukkan tinggi & berat untuk dapat status BMI instan.",
            },
            {
              num: "02",
              title: "Belajar Seru",
              desc: "Ikuti modul interaktif & video pendek tiap hari.",
            },
            {
              num: "03",
              title: "Kumpulkan Badge",
              desc: "Selesaikan modul, dapatkan poin, naikkan level!",
            },
          ].map((s) => (
            <Card key={s.num} className="bg-white">
              <div className="text-3xl font-black text-primary/30">{s.num}</div>
              <div className="mt-1 text-lg font-extrabold">{s.title}</div>
              <p className="mt-1 text-sm text-gray-600">{s.desc}</p>
            </Card>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white p-5 shadow-soft">
          <div>
            <div className="text-base font-extrabold">Siap mulai perjalananmu?</div>
            <div className="text-sm text-gray-600">
              Gratis untuk siswa, orang tua, dan guru.
            </div>
          </div>
          <Button href="/login" variant="primary">
            Buat Akun Gratis
          </Button>
        </div>
      </section>

      <footer className="pb-4 pt-6 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} GEN-Z GROWTH · Untuk generasi Indonesia bebas
        stunting.
      </footer>
    </div>
  );
}
