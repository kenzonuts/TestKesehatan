"use client";

import Link from "next/link";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import ProgressBar from "@/components/ui/ProgressBar";
import Badge from "@/components/ui/Badge";
import { useGame } from "@/components/GameProvider";
import { user, child, modules, allBadges } from "@/lib/data";

const roleLabel = {
  orang_tua: "Orang Tua",
  siswa: "Siswa",
  guru: "Guru",
};

export default function ProfilePage() {
  const { points, badges, moduleProgress, overallProgress } = useGame();

  const completedCount = Object.values(moduleProgress).filter((v) => v === 100).length;

  return (
    <div className="space-y-6">
      {/* Profile header */}
      <Card className="overflow-hidden !p-0">
        <div className="h-24 bg-gradient-to-r from-primary to-secondary" />
        <div className="-mt-12 flex flex-col items-center px-5 pb-6 text-center sm:flex-row sm:items-end sm:gap-5 sm:text-left">
          <div className="flex h-24 w-24 items-center justify-center rounded-3xl border-4 border-white bg-primary-50 text-5xl shadow-card">
            {user.avatar}
          </div>
          <div className="mt-3 flex-1 sm:mt-0">
            <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
              <h1 className="text-2xl font-extrabold">{user.name}</h1>
              <Badge color="primary">{roleLabel[user.role] || user.role}</Badge>
            </div>
            <p className="text-sm text-gray-500">{user.email}</p>
          </div>
          <div className="mt-3 flex gap-2 sm:mt-0">
            <Button variant="outline" href="/login">
              Keluar
            </Button>
          </div>
        </div>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Card className="text-center">
          <div className="text-3xl">⭐</div>
          <div className="mt-1 text-2xl font-extrabold text-primary-600">{points}</div>
          <div className="text-xs text-gray-500">Total Poin</div>
        </Card>
        <Card className="text-center">
          <div className="text-3xl">🏆</div>
          <div className="mt-1 text-2xl font-extrabold text-secondary-500">
            {badges.length}
          </div>
          <div className="text-xs text-gray-500">Badge</div>
        </Card>
        <Card className="text-center">
          <div className="text-3xl">📚</div>
          <div className="mt-1 text-2xl font-extrabold">{completedCount}</div>
          <div className="text-xs text-gray-500">Modul Selesai</div>
        </Card>
        <Card className="text-center">
          <div className="text-3xl">📈</div>
          <div className="mt-1 text-2xl font-extrabold">{overallProgress}%</div>
          <div className="text-xs text-gray-500">Progres Total</div>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {/* Child info */}
        <Card>
          <div className="text-xs font-bold uppercase tracking-wide text-gray-500">
            Profil Anak
          </div>
          <div className="mt-3 flex items-center gap-3">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary-50 text-3xl">
              {child.avatar}
            </div>
            <div>
              <div className="text-lg font-extrabold">{child.name}</div>
              <div className="text-xs text-gray-500">
                {child.age} tahun · {child.grade}
              </div>
            </div>
          </div>

          <div className="mt-4 space-y-3 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-500">Tinggi</span>
              <span className="font-semibold">124 cm</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Berat</span>
              <span className="font-semibold">27 kg</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Status Gizi</span>
              <span className="font-semibold text-primary-600">Normal</span>
            </div>
          </div>

          <Button href="/cek-gizi" variant="outline" className="mt-4 w-full !py-2 text-sm">
            Update Cek Gizi
          </Button>
        </Card>

        {/* Progress summary */}
        <Card className="lg:col-span-2">
          <div className="flex items-center justify-between">
            <div className="text-xs font-bold uppercase tracking-wide text-gray-500">
              Ringkasan Progres
            </div>
            <Link href="/learning" className="text-xs font-semibold text-primary-600">
              Semua modul →
            </Link>
          </div>

          <div className="mt-4 space-y-4">
            {modules.map((m) => {
              const p = moduleProgress[m.id] ?? m.progress;
              return (
                <div key={m.id}>
                  <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{m.emoji}</span>
                      <span className="font-semibold">{m.title}</span>
                    </div>
                    <span className="text-xs font-semibold text-gray-500">{p}%</span>
                  </div>
                  <ProgressBar value={p} className="mt-1" />
                </div>
              );
            })}
          </div>
        </Card>
      </div>

      {/* Badges */}
      <Card>
        <div className="flex items-center justify-between">
          <div>
            <div className="text-xs font-bold uppercase tracking-wide text-gray-500">
              Koleksi Badge
            </div>
            <h2 className="text-lg font-extrabold">{badges.length} dari {allBadges.length} terbuka</h2>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-6">
          {allBadges.map((b) => {
            const earned = badges.includes(b.name);
            return (
              <div
                key={b.name}
                className={`rounded-2xl border p-3 text-center transition ${
                  earned
                    ? "border-primary-100 bg-primary-50"
                    : "border-gray-100 bg-gray-50 opacity-60 grayscale"
                }`}
              >
                <div className="text-3xl">{b.emoji}</div>
                <div className="mt-1 text-xs font-extrabold">{b.name}</div>
              </div>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
