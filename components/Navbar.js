"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useGame } from "./GameProvider";

const links = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/learning", label: "Belajar" },
  { href: "/cek-gizi", label: "Cek Gizi" },
  { href: "/kantin", label: "Kantin" },
  { href: "/community", label: "Komunitas" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { points } = useGame();

  return (
    <header className="sticky top-0 z-40 border-b border-gray-100 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-secondary text-lg shadow-card">
            🌱
          </div>
          <div className="leading-tight">
            <div className="text-sm font-extrabold tracking-tight sm:text-base">
              GEN-Z GROWTH
            </div>
            <div className="hidden text-[10px] font-medium text-gray-500 sm:block">
              Gerakan Eliminasi Stunting & Gizi Sekolah
            </div>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {links.map((l) => {
            const active = pathname === l.href || pathname.startsWith(l.href + "/");
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`rounded-xl px-3 py-2 text-sm font-semibold transition ${
                  active
                    ? "bg-primary-50 text-primary-600"
                    : "text-gray-600 hover:text-primary"
                }`}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden items-center gap-1 rounded-full bg-secondary-50 px-3 py-1.5 text-xs font-bold text-secondary-500 sm:flex">
            <span>⭐</span>
            <span>{points} pts</span>
          </div>
          <Link
            href="/profile"
            className={`rounded-full border border-gray-200 px-3 py-1.5 text-xs font-semibold transition hover:border-primary hover:text-primary ${
              pathname === "/profile" ? "border-primary text-primary" : "text-gray-600"
            }`}
          >
            Profil
          </Link>
        </div>
      </div>
    </header>
  );
}
