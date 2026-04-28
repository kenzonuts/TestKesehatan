"use client";

import { useMemo } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import ProgressBar from "@/components/ui/ProgressBar";
import Badge from "@/components/ui/Badge";
import { useGame } from "@/components/GameProvider";
import { modules } from "@/lib/data";

export default function ModuleDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const { moduleProgress, completed, completeModule } = useGame();

  const mod = useMemo(() => modules.find((m) => String(m.id) === String(id)), [id]);

  if (!mod) {
    return (
      <Card className="text-center">
        <div className="text-2xl">🤔</div>
        <h1 className="mt-2 text-lg font-extrabold">Modul tidak ditemukan</h1>
        <Button href="/learning" variant="primary" className="mt-4">
          Kembali ke daftar
        </Button>
      </Card>
    );
  }

  const progress = moduleProgress[mod.id] ?? mod.progress;
  const isDone = progress === 100 || completed[mod.id];

  const next = modules.find(
    (m) => m.id !== mod.id && (moduleProgress[m.id] ?? m.progress) < 100
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Link
          href="/learning"
          className="text-sm font-semibold text-gray-600 hover:text-primary"
        >
          ← Semua modul
        </Link>
        <div className="flex items-center gap-2">
          <Badge color="primary">{mod.level}</Badge>
          <Badge color="gray">{mod.duration}</Badge>
        </div>
      </div>

      <Card className="overflow-hidden !p-0">
        <div
          className={`flex flex-wrap items-center gap-4 bg-gradient-to-br ${mod.color} p-6 sm:p-8`}
        >
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-4xl shadow-card">
            {mod.emoji}
          </div>
          <div className="flex-1">
            <h1 className="text-2xl font-extrabold sm:text-3xl">{mod.title}</h1>
            <p className="mt-1 max-w-xl text-sm text-gray-700">{mod.description}</p>
          </div>
          <div className="rounded-2xl bg-white px-4 py-2 text-sm font-bold text-secondary-500 shadow-card">
            +{mod.points} poin
          </div>
        </div>

        <div className="space-y-5 p-5 sm:p-8">
          {/* Video */}
          <div className="overflow-hidden rounded-2xl bg-gray-900">
            {mod.video ? (
              <iframe
                src={mod.video}
                title={mod.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="aspect-video w-full"
              />
            ) : (
              <div className="grid aspect-video w-full place-items-center text-white">
                <div className="text-center">
                  <div className="text-5xl">▶️</div>
                  <div className="mt-2 text-sm font-semibold">Video segera hadir</div>
                </div>
              </div>
            )}
          </div>

          {/* Description */}
          <div>
            <h2 className="text-lg font-extrabold">Deskripsi Modul</h2>
            <p className="mt-2 text-sm leading-relaxed text-gray-600">
              {mod.description} Modul ini akan membahas pentingnya {mod.title.toLowerCase()}{" "}
              untuk pertumbuhan optimal anak. Kamu akan belajar lewat video pendek,
              ilustrasi sederhana, dan kuis singkat di akhir sesi. Selesaikan untuk dapat
              poin dan badge baru!
            </p>

            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              <li className="flex items-start gap-2 rounded-2xl bg-gray-50 p-3 text-sm">
                <span>✅</span> Video edukasi pendek
              </li>
              <li className="flex items-start gap-2 rounded-2xl bg-gray-50 p-3 text-sm">
                <span>✅</span> Tips harian praktis
              </li>
              <li className="flex items-start gap-2 rounded-2xl bg-gray-50 p-3 text-sm">
                <span>✅</span> Kuis singkat di akhir
              </li>
              <li className="flex items-start gap-2 rounded-2xl bg-gray-50 p-3 text-sm">
                <span>✅</span> Bonus: badge & poin
              </li>
            </ul>
          </div>

          {/* Progress */}
          <div>
            <div className="flex items-center justify-between text-sm font-semibold text-gray-600">
              <span>Progres modul</span>
              <span>{progress}%</span>
            </div>
            <ProgressBar value={progress} className="mt-2" />
          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center gap-3">
            <Button
              variant="primary"
              onClick={() => completeModule(mod)}
              disabled={isDone}
              className={isDone ? "!opacity-60" : ""}
            >
              {isDone ? "✓ Selesai" : "Selesaikan & Klaim +10"}
            </Button>
            {next && (
              <Button href={`/learning/${next.id}`} variant="outline">
                Modul berikutnya →
              </Button>
            )}
            <Button
              variant="outline"
              onClick={() => router.push("/learning")}
              className="!hidden sm:!inline-flex"
            >
              Kembali
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
