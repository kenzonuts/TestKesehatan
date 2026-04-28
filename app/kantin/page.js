"use client";

import { useState } from "react";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import { kantinFoods } from "@/lib/data";

const tagColor = {
  protein: "primary",
  murah: "secondary",
  cepat: "blue",
  kalsium: "yellow",
};

const tagLabel = {
  protein: "💪 Protein",
  murah: "💰 Murah",
  cepat: "⚡ Cepat",
  kalsium: "🥛 Kalsium",
};

const filters = ["Semua", "protein", "murah", "cepat", "kalsium"];

export default function KantinPage() {
  const [filter, setFilter] = useState("Semua");

  const list = kantinFoods.filter(
    (f) => filter === "Semua" || f.tags.includes(filter)
  );

  return (
    <div className="space-y-6">
      <section className="rounded-3xl bg-gradient-to-br from-yellow-50 via-white to-secondary-50 p-6 sm:p-8">
        <div className="text-xs font-bold uppercase tracking-wide text-secondary-500">
          Kantin Virtual
        </div>
        <h1 className="text-2xl font-extrabold sm:text-3xl">
          Menu sehat, murah, dan kekinian 🍱
        </h1>
        <p className="mt-1 max-w-xl text-sm text-gray-600">
          Inspirasi bekal dan jajanan kantin yang ramah gizi anak sekolah.
        </p>
      </section>

      <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold capitalize transition ${
              filter === f
                ? "bg-secondary text-white shadow-card"
                : "bg-white text-gray-600 shadow-soft hover:text-secondary"
            }`}
          >
            {f === "Semua" ? f : tagLabel[f] || f}
          </button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((food) => (
          <Card key={food.id} className="flex h-full flex-col">
            <div className="flex h-32 items-center justify-center rounded-2xl bg-gradient-to-br from-yellow-50 to-secondary-50 text-6xl">
              {food.emoji}
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-2">
              {food.tags.map((t) => (
                <Badge key={t} color={tagColor[t] || "gray"}>
                  {tagLabel[t] || t}
                </Badge>
              ))}
            </div>
            <h3 className="mt-2 text-lg font-extrabold">{food.name}</h3>
            <p className="mt-1 text-sm text-gray-600">{food.desc}</p>
            <div className="mt-auto flex items-center justify-between pt-4">
              <div className="text-base font-extrabold text-secondary-500">
                {food.price}
              </div>
              <button className="rounded-full bg-primary-50 px-3 py-1.5 text-xs font-bold text-primary-600 transition hover:bg-primary hover:text-white">
                + Bekal
              </button>
            </div>
          </Card>
        ))}
      </div>

      {list.length === 0 && (
        <Card className="text-center text-gray-500">
          Tidak ada menu untuk kategori ini.
        </Card>
      )}
    </div>
  );
}
