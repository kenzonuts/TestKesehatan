"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  { href: "/dashboard", label: "Home", icon: "🏠" },
  { href: "/learning", label: "Belajar", icon: "📚" },
  { href: "/cek-gizi", label: "Cek Gizi", icon: "📊" },
  { href: "/kantin", label: "Kantin", icon: "🍱" },
  { href: "/community", label: "Komunitas", icon: "💬" },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-gray-100 bg-white/95 backdrop-blur-md lg:hidden">
      <ul className="mx-auto grid max-w-md grid-cols-5 px-2 pb-[env(safe-area-inset-bottom)] pt-2">
        {items.map((it) => {
          const active = pathname === it.href || pathname.startsWith(it.href + "/");
          return (
            <li key={it.href}>
              <Link
                href={it.href}
                className={`flex flex-col items-center gap-0.5 rounded-xl py-1 text-[10px] font-semibold transition ${
                  active ? "text-primary-600" : "text-gray-500"
                }`}
              >
                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-2xl text-lg transition ${
                    active ? "bg-primary-50" : ""
                  }`}
                >
                  {it.icon}
                </span>
                {it.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
