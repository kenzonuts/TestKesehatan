"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { modules as initialModules, initialBadges } from "@/lib/data";

const GameContext = createContext(null);

const STORAGE_KEY = "genz-growth-state-v1";

export function GameProvider({ children }) {
  const [points, setPoints] = useState(120);
  const [badges, setBadges] = useState(initialBadges);
  const [moduleProgress, setModuleProgress] = useState(() =>
    initialModules.reduce((acc, m) => ({ ...acc, [m.id]: m.progress }), {})
  );
  const [completed, setCompleted] = useState({});
  const [toast, setToast] = useState(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const data = JSON.parse(raw);
        if (typeof data.points === "number") setPoints(data.points);
        if (Array.isArray(data.badges)) setBadges(data.badges);
        if (data.moduleProgress) setModuleProgress(data.moduleProgress);
        if (data.completed) setCompleted(data.completed);
      }
    } catch (e) {}
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ points, badges, moduleProgress, completed })
      );
    } catch (e) {}
  }, [points, badges, moduleProgress, completed, hydrated]);

  const showToast = (message, emoji = "🎉") => {
    setToast({ message, emoji });
    setTimeout(() => setToast(null), 2800);
  };

  const completeModule = (mod) => {
    if (completed[mod.id]) {
      showToast("Modul sudah pernah diselesaikan", "✅");
      return;
    }
    setCompleted((c) => ({ ...c, [mod.id]: true }));
    setModuleProgress((p) => ({ ...p, [mod.id]: 100 }));
    setPoints((pt) => pt + (mod.points || 10));

    const badgeMap = {
      1: "Sarapan Juara",
      2: "Detektif Gizi",
      3: "Penjaga Tulang",
      4: "Pahlawan Protein",
      5: "Pahlawan Air",
      6: "Master Pelangi",
    };
    const newBadge = badgeMap[mod.id];
    if (newBadge && !badges.includes(newBadge)) {
      setBadges((b) => [...b, newBadge]);
      showToast(`+10 poin & badge baru: ${newBadge}!`, "🏆");
    } else {
      showToast(`+${mod.points || 10} poin! Mantap!`, "⭐");
    }
  };

  const overallProgress = useMemo(() => {
    const values = Object.values(moduleProgress);
    if (!values.length) return 0;
    return Math.round(values.reduce((a, b) => a + b, 0) / values.length);
  }, [moduleProgress]);

  const value = {
    points,
    setPoints,
    badges,
    setBadges,
    moduleProgress,
    completed,
    completeModule,
    overallProgress,
    showToast,
  };

  return (
    <GameContext.Provider value={value}>
      {children}
      {toast && (
        <div className="fixed left-1/2 top-6 z-[60] -translate-x-1/2 animate-fade-up">
          <div className="flex items-center gap-3 rounded-2xl bg-gray-900 px-5 py-3 text-sm font-semibold text-white shadow-2xl">
            <span className="text-xl">{toast.emoji}</span>
            <span>{toast.message}</span>
          </div>
        </div>
      )}
    </GameContext.Provider>
  );
}

export function useGame() {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error("useGame must be used inside GameProvider");
  return ctx;
}
