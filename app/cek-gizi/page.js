"use client";

import { useState } from "react";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { useGame } from "@/components/GameProvider";

function getStatus(bmi) {
  if (!bmi) return null;
  if (bmi < 18.5)
    return {
      label: "Kurang",
      color: "red",
      tip: "Perlu tambah asupan protein, karbohidrat sehat, dan kalori harian. Konsultasi dengan ahli gizi.",
      indicator: 25,
    };
  if (bmi <= 24.9)
    return {
      label: "Normal",
      color: "green",
      tip: "Mantap! Pertahankan pola makan seimbang & aktivitas fisik 60 menit/hari.",
      indicator: 65,
    };
  return {
    label: "Lebih",
    color: "yellow",
    tip: "Kurangi gula, garam, lemak. Perbanyak sayur, buah, dan aktivitas fisik harian.",
    indicator: 90,
  };
}

const colorMap = {
  red: { bg: "bg-red-50", text: "text-red-600", dot: "bg-red-500", grad: "from-red-400 to-red-500" },
  yellow: {
    bg: "bg-yellow-50",
    text: "text-yellow-700",
    dot: "bg-yellow-500",
    grad: "from-yellow-400 to-yellow-500",
  },
  green: {
    bg: "bg-primary-50",
    text: "text-primary-600",
    dot: "bg-primary",
    grad: "from-primary-300 to-primary",
  },
};

export default function CekGiziPage() {
  const { showToast } = useGame();
  const [form, setForm] = useState({ height: "", weight: "", age: "", name: "" });
  const [result, setResult] = useState(null);

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = (e) => {
    e.preventDefault();
    const h = parseFloat(form.height);
    const w = parseFloat(form.weight);
    if (!h || !w || h <= 0 || w <= 0) {
      showToast("Isi tinggi & berat dengan benar", "⚠️");
      return;
    }
    const bmi = w / Math.pow(h / 100, 2);
    setResult({ bmi: Number(bmi.toFixed(1)), height: h, weight: w });
    showToast("Hasil cek gizi siap!", "✅");
  };

  const reset = () => {
    setForm({ height: "", weight: "", age: "", name: "" });
    setResult(null);
  };

  const status = result ? getStatus(result.bmi) : null;
  const palette = status ? colorMap[status.color] : null;

  return (
    <div className="space-y-6">
      <section className="rounded-3xl bg-gradient-to-br from-secondary-50 via-white to-primary-50 p-6 sm:p-8">
        <div className="text-xs font-bold uppercase tracking-wide text-secondary-500">
          Cek Gizi
        </div>
        <h1 className="text-2xl font-extrabold sm:text-3xl">
          Pantau status gizi anak dengan satu ketukan 📏
        </h1>
        <p className="mt-1 max-w-xl text-sm text-gray-600">
          Masukkan tinggi dan berat. Kami akan hitung BMI dan rekomendasi langkah
          berikutnya secara otomatis.
        </p>
      </section>

      <div className="grid gap-4 lg:grid-cols-5">
        <Card className="lg:col-span-2">
          <h2 className="text-lg font-extrabold">Form Cek Gizi</h2>
          <p className="text-sm text-gray-500">Isi data anak di bawah.</p>

          <form onSubmit={onSubmit} className="mt-4 space-y-4">
            <div>
              <label className="text-sm font-semibold text-gray-700">Nama Anak</label>
              <input
                name="name"
                value={form.name}
                onChange={onChange}
                placeholder="Contoh: Budi"
                className="mt-1 w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-sm font-semibold text-gray-700">Usia</label>
                <input
                  name="age"
                  type="number"
                  min="1"
                  value={form.age}
                  onChange={onChange}
                  placeholder="10"
                  className="mt-1 w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
                />
              </div>
              <div>
                <label className="text-sm font-semibold text-gray-700">Tinggi (cm)</label>
                <input
                  name="height"
                  type="number"
                  min="1"
                  step="0.1"
                  required
                  value={form.height}
                  onChange={onChange}
                  placeholder="124"
                  className="mt-1 w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
                />
              </div>
            </div>
            <div>
              <label className="text-sm font-semibold text-gray-700">Berat (kg)</label>
              <input
                name="weight"
                type="number"
                min="1"
                step="0.1"
                required
                value={form.weight}
                onChange={onChange}
                placeholder="27"
                className="mt-1 w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
              />
            </div>

            <div className="flex gap-2">
              <Button type="submit" variant="primary" className="flex-1">
                Hitung BMI
              </Button>
              <Button type="button" variant="outline" onClick={reset}>
                Reset
              </Button>
            </div>
          </form>
        </Card>

        <Card className="lg:col-span-3">
          {!result ? (
            <div className="grid h-full place-items-center py-10 text-center">
              <div>
                <div className="text-5xl">📊</div>
                <h3 className="mt-3 text-lg font-extrabold">Hasil akan muncul di sini</h3>
                <p className="mt-1 text-sm text-gray-500">
                  Isi form di samping dan tekan{" "}
                  <span className="font-semibold">Hitung BMI</span>.
                </p>
              </div>
            </div>
          ) : (
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <div className="text-xs font-bold uppercase text-gray-500">
                    BMI {form.name && `· ${form.name}`}
                  </div>
                  <div className="text-4xl font-black sm:text-5xl">{result.bmi}</div>
                  <div className="text-xs text-gray-500">
                    {result.height} cm · {result.weight} kg
                  </div>
                </div>
                <div
                  className={`flex items-center gap-2 rounded-2xl px-4 py-3 ${palette.bg}`}
                >
                  <span className={`h-3 w-3 rounded-full ${palette.dot}`} />
                  <div>
                    <div className="text-[10px] font-bold uppercase text-gray-500">
                      Status
                    </div>
                    <div className={`text-lg font-extrabold ${palette.text}`}>
                      {status.label}
                    </div>
                  </div>
                </div>
              </div>

              {/* Indicator bar */}
              <div className="mt-6">
                <div className="relative h-3 w-full overflow-hidden rounded-full bg-gradient-to-r from-red-300 via-primary-300 to-yellow-300">
                  <div
                    className="absolute -top-1 h-5 w-1 rounded-full bg-gray-900 shadow-lg transition-all duration-700"
                    style={{ left: `calc(${status.indicator}% - 2px)` }}
                  />
                </div>
                <div className="mt-2 flex justify-between text-[10px] font-semibold text-gray-500">
                  <span>Kurang &lt;18.5</span>
                  <span>Normal 18.5–24.9</span>
                  <span>Lebih &gt;25</span>
                </div>
              </div>

              <div className={`mt-6 rounded-2xl ${palette.bg} p-4`}>
                <div className={`text-xs font-bold uppercase ${palette.text}`}>
                  Rekomendasi
                </div>
                <p className="mt-1 text-sm text-gray-700">{status.tip}</p>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                <Button href="/learning" variant="primary">
                  Mulai Modul Sesuai
                </Button>
                <Button href="/kantin" variant="outline">
                  Lihat Menu Sehat
                </Button>
              </div>
            </div>
          )}
        </Card>
      </div>

      <Card className="bg-gray-50">
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <div className="text-3xl">🩺</div>
            <div className="mt-1 font-extrabold">Bukan diagnosis</div>
            <div className="text-xs text-gray-600">
              Hasil ini panduan awal. Untuk diagnosis akurat, konsultasi dengan ahli gizi
              atau dokter anak.
            </div>
          </div>
          <div>
            <div className="text-3xl">📈</div>
            <div className="mt-1 font-extrabold">Pantau berkala</div>
            <div className="text-xs text-gray-600">
              Lakukan cek gizi tiap bulan untuk lihat tren pertumbuhan anak.
            </div>
          </div>
          <div>
            <div className="text-3xl">🥗</div>
            <div className="mt-1 font-extrabold">Pola makan seimbang</div>
            <div className="text-xs text-gray-600">
              Karbo, protein, sayur, buah, susu — kuncinya variasi setiap hari.
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
