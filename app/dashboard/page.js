"use client";

import Link from "next/link";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import ProgressBar from "@/components/ui/ProgressBar";
import Badge from "@/components/ui/Badge";
import GrowthChart from "@/components/GrowthChart";
import { useGame } from "@/components/GameProvider";
import { user, child, growthData, modules, allBadges } from "@/lib/data";

export default function DashboardPage() {
  const { points, badges, moduleProgress, overallProgress } = useGame();

  const inProgress = modules
    .map((m) => ({ ...m, progress: moduleProgress[m.id] ?? m.progress }))
    .filter((m) => m.progress > 0 && m.progress < 100)
    .slice(0, 2);

  const next =
    inProgress[0] ||
    modules.find((m) => (moduleProgress[m.id] ?? m.progress) === 0) ||
    modules[0];

  const earnedBadges = allBadges.filter((b) => badges.includes(b.name));

  return (
    <div className="space-y-6">
      {/* Welcome */}
      <section className="rounded-3xl bg-gradient-to-br from-primary to-primary-500 p-6 text-white shadow-card sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="text-sm font-medium opacity-90">Halo,</div>
            <h1 className="text-2xl font-extrabold sm:text-3xl">{user.name} 👋</h1>
            <p className="mt-1 text-sm text-white/90">
              Yuk lanjutkan misi tumbuh sehat hari ini!
            </p>
          </div>
          <div className="flex items-center gap-3 rounded-2xl bg-white/15 px-4 py-3 backdrop-blur">
            <span className="text-2xl">⭐</span>
            <div>
              <div className="text-xs font-medium opacity-90">Total Poin</div>
              <div className="text-2xl font-extrabold leading-none">{points}</div>
            </div>
          </div>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-3">
          <div className="rounded-2xl bg-white/15 p-4 backdrop-blur">
            <div className="text-xs opacity-90">Modul Selesai</div>
            <div className="text-xl font-extrabold">
              {Object.values(moduleProgress).filter((v) => v === 100).length}/
              {modules.length}
            </div>
          </div>
          <div className="rounded-2xl bg-white/15 p-4 backdrop-blur">
            <div className="text-xs opacity-90">Total Badge</div>
            <div className="text-xl font-extrabold">{badges.length}</div>
          </div>
          <div className="rounded-2xl bg-white/15 p-4 backdrop-blur">
            <div className="text-xs opacity-90">Progres Belajar</div>
            <div className="text-xl font-extrabold">{overallProgress}%</div>
          </div>
        </div>
      </section>

      {/* Quick actions */}
      <section className="grid gap-4 sm:grid-cols-2">
        <Card className="bg-gradient-to-br from-primary-50 to-white">
          <div className="flex items-start gap-4">
            <div className="text-4xl">{next.emoji || "📚"}</div>
            <div className="flex-1">
              <div className="text-xs font-bold uppercase tracking-wide text-primary-600">
                Lanjutkan belajar
              </div>
              <div className="text-lg font-extrabold">{next.title}</div>
              <ProgressBar
                value={moduleProgress[next.id] ?? next.progress}
                className="mt-3"
              />
              <div className="mt-3 flex gap-2">
                <Button href={`/learning/${next.id}`} variant="primary" className="!py-2">
                  Lanjutkan →
                </Button>
              </div>
            </div>
          </div>
        </Card>

        <Card className="bg-gradient-to-br from-secondary-50 to-white">
          <div className="flex items-start gap-4">
            <div className="text-4xl">📏</div>
            <div className="flex-1">
              <div className="text-xs font-bold uppercase tracking-wide text-secondary-500">
                Cek Gizi Sekarang
              </div>
              <div className="text-lg font-extrabold">Pantau {child.name}</div>
              <p className="mt-1 text-sm text-gray-600">
                {child.age} tahun · {child.grade}
              </p>
              <div className="mt-3 flex gap-2">
                <Button href="/cek-gizi" variant="secondary" className="!py-2">
                  Cek BMI →
                </Button>
              </div>
            </div>
          </div>
        </Card>
      </section>

      {/* Child summary + chart */}
      <section className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="text-xs font-bold uppercase tracking-wide text-gray-500">
                Pertumbuhan {child.name}
              </div>
              <div className="text-lg font-extrabold">6 bulan terakhir</div>
            </div>
            <div className="flex items-center gap-2">
              <Badge color="primary">+4 cm</Badge>
              <Badge color="secondary">+2.2 kg</Badge>
            </div>
          </div>
          <div className="mt-4">
            <GrowthChart data={growthData} />
          </div>
        </Card>

        <Card>
          <div className="text-xs font-bold uppercase tracking-wide text-gray-500">
            Profil Anak
          </div>
          <div className="mt-3 flex items-center gap-3">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-50 text-3xl">
              {child.avatar}
            </div>
            <div>
              <div className="text-lg font-extrabold">{child.name}</div>
              <div className="text-xs text-gray-500">
                {child.age} tahun · {child.grade}
              </div>
            </div>
          </div>

          <div className="mt-5 space-y-3">
            <div>
              <div className="flex justify-between text-xs font-semibold text-gray-600">
                <span>Tinggi badan</span>
                <span>124 / 130 cm</span>
              </div>
              <ProgressBar value={95} className="mt-1" />
            </div>
            <div>
              <div className="flex justify-between text-xs font-semibold text-gray-600">
                <span>Berat badan</span>
                <span>27 / 32 kg</span>
              </div>
              <ProgressBar value={84} color="secondary" className="mt-1" />
            </div>
            <div>
              <div className="flex justify-between text-xs font-semibold text-gray-600">
                <span>Status Gizi</span>
                <span className="text-primary-600">Normal</span>
              </div>
              <ProgressBar value={70} className="mt-1" />
            </div>
          </div>
        </Card>
      </section>

      {/* Badges */}
      <section className="space-y-3">
        <div className="flex items-end justify-between">
          <div>
            <div className="text-xs font-bold uppercase tracking-wide text-gray-500">
              Koleksi
            </div>
            <h2 className="text-xl font-extrabold">Badge kamu 🏆</h2>
          </div>
          <Link
            href="/profile"
            className="text-sm font-semibold text-primary-600 hover:underline"
          >
            Lihat semua →
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {allBadges.map((b) => {
            const earned = badges.includes(b.name);
            return (
              <Card
                key={b.name}
                className={`text-center transition ${
                  earned ? "" : "opacity-50 grayscale"
                }`}
              >
                <div className="text-3xl">{b.emoji}</div>
                <div className="mt-2 text-sm font-extrabold">{b.name}</div>
                <div className="mt-0.5 text-[10px] text-gray-500">{b.desc}</div>
                {earned ? (
                  <div className="mt-2 inline-block rounded-full bg-primary-50 px-2 py-0.5 text-[10px] font-bold text-primary-600">
                    DIDAPATKAN
                  </div>
                ) : (
                  <div className="mt-2 inline-block rounded-full bg-gray-100 px-2 py-0.5 text-[10px] font-bold text-gray-500">
                    Terkunci
                  </div>
                )}
              </Card>
            );
          })}
        </div>
      </section>

      {/* Continue modules list */}
      <section className="space-y-3">
        <h2 className="text-xl font-extrabold">Modul untuk hari ini 📚</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {modules.slice(0, 3).map((m) => {
            const progress = moduleProgress[m.id] ?? m.progress;
            return (
              <Card key={m.id}>
                <div className="flex items-center gap-3">
                  <div className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${m.color} text-2xl`}>
                    {m.emoji}
                  </div>
                  <div className="flex-1">
                    <div className="text-base font-extrabold">{m.title}</div>
                    <div className="text-xs text-gray-500">
                      {m.duration} · {m.level}
                    </div>
                  </div>
                </div>
                <ProgressBar value={progress} className="mt-4" showLabel />
                <Button
                  href={`/learning/${m.id}`}
                  variant="outline"
                  className="mt-3 w-full !py-2 text-sm"
                >
                  {progress === 0 ? "Mulai" : progress === 100 ? "Ulangi" : "Lanjutkan"}
                </Button>
              </Card>
            );
          })}
        </div>
      </section>
    </div>
  );
}
