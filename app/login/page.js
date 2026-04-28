"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";

export default function LoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    email: "andi@example.com",
    password: "demo1234",
    role: "orang_tua",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => router.push("/dashboard"), 600);
  };

  return (
    <div className="grid min-h-[70vh] place-items-center py-6">
      <Card className="w-full max-w-md">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-secondary text-2xl shadow-card">
            🌱
          </div>
          <div>
            <h1 className="text-xl font-extrabold">Selamat datang!</h1>
            <p className="text-sm text-gray-600">Masuk untuk melanjutkan belajar.</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label className="text-sm font-semibold text-gray-700">Email</label>
            <input
              type="email"
              name="email"
              required
              value={form.email}
              onChange={handleChange}
              className="mt-1 w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
              placeholder="kamu@email.com"
            />
          </div>

          <div>
            <label className="text-sm font-semibold text-gray-700">Password</label>
            <input
              type="password"
              name="password"
              required
              value={form.password}
              onChange={handleChange}
              className="mt-1 w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
              placeholder="••••••••"
            />
          </div>

          <div>
            <label className="text-sm font-semibold text-gray-700">Daftar sebagai</label>
            <select
              name="role"
              value={form.role}
              onChange={handleChange}
              className="mt-1 w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-4 focus:ring-primary/10"
            >
              <option value="siswa">Siswa</option>
              <option value="orang_tua">Orang Tua</option>
              <option value="guru">Guru</option>
            </select>
          </div>

          <Button type="submit" variant="primary" className="w-full" disabled={loading}>
            {loading ? "Masuk..." : "Masuk"}
          </Button>

          <div className="flex items-center gap-3 text-xs text-gray-500">
            <div className="h-px flex-1 bg-gray-200" /> atau
            <div className="h-px flex-1 bg-gray-200" />
          </div>

          <Link
            href="/dashboard"
            className="block w-full rounded-2xl border border-gray-200 bg-white px-4 py-3 text-center text-sm font-semibold text-gray-700 transition hover:border-primary hover:text-primary"
          >
            Lanjutkan sebagai Tamu
          </Link>
        </form>

        <p className="mt-6 text-center text-xs text-gray-500">
          Belum punya akun?{" "}
          <Link href="/login" className="font-semibold text-primary-600">
            Daftar gratis
          </Link>
        </p>
      </Card>
    </div>
  );
}
