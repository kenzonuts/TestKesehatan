"use client";

import { useState } from "react";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import ProgressBar from "@/components/ui/ProgressBar";
import Badge from "@/components/ui/Badge";
import { useGame } from "@/components/GameProvider";
import { modules } from "@/lib/data";

const filters = ["Semua", "Pemula", "Menengah", "Belum Selesai"];

export default function LearningPage() {
  const { moduleProgress, points, badges } = useGame();
  const [filter, setFilter] = useState("Semua");

  const list = modules
    .map((m) => ({ ...m, progress: moduleProgress[m.id] ?? m.progress }))
    .filter((m) => {
      if (filter === "Semua") return true;
      if (filter === "Belum Selesai") return m.progress < 100;
      return m.level === filter;
    });

  return (
    <div className="space-y-6">
      <section className="rounded-3xl bg-gradient-to-br from-primary-50 via-white to-secondary-50 p-6 sm:p-8">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="text-xs font-bold uppercase tracking-wide text-primary-600">
              Learning Hub
            </div>
            <h1 className="text-2xl font-extrabold sm:text-3xl">
              Belajar gizi seru, satu misi tiap hari 🎯
            </h1>
            <p className="mt-1 max-w-xl text-sm text-gray-600">
              Selesaikan modul untuk mendapatkan +10 poin dan unlock badge baru.
            </p>
          </div>
          <div className="flex gap-3">
            <div className="rounded-2xl bg-white px-4 py-3 shadow-soft">
              <div className="text-[10px] font-bold uppercase text-gray-500">Poin</div>
              <div className="text-lg font-extrabold text-primary-600">{points}</div>
            </div>
            <div className="rounded-2xl bg-white px-4 py-3 shadow-soft">
              <div className="text-[10px] font-bold uppercase text-gray-500">Badge</div>
              <div className="text-lg font-extrabold text-secondary-500">
                {badges.length}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition ${
              filter === f
                ? "bg-primary text-white shadow-card"
                : "bg-white text-gray-600 shadow-soft hover:text-primary"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((m) => (
          <Card key={m.id} className="flex h-full flex-col">
            <div
              className={`flex h-28 items-center justify-center rounded-2xl bg-gradient-to-br ${m.color} text-5xl`}
            >
              {m.emoji}
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              <Badge color="primary">{m.level}</Badge>
              <Badge color="gray">{m.duration}</Badge>
              {m.progress === 100 && <Badge color="secondary">Selesai</Badge>}
            </div>
            <h3 className="mt-3 text-lg font-extrabold">{m.title}</h3>
            <p className="mt-1 text-sm text-gray-600">{m.description}</p>

            <div className="mt-auto pt-4">
              <ProgressBar value={m.progress} showLabel />
              <Button
                href={`/learning/${m.id}`}
                variant={m.progress === 100 ? "outline" : "primary"}
                className="mt-3 w-full !py-2 text-sm"
              >
                {m.progress === 0
                  ? "Mulai"
                  : m.progress === 100
                  ? "Ulangi"
                  : "Lanjutkan"}
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {list.length === 0 && (
        <Card className="text-center text-gray-500">
          Tidak ada modul untuk filter ini.
        </Card>
      )}
    </div>
  );
}
