"use client";

import { useEffect, useState } from "react";

interface PreloaderProps {
  sceneReady: boolean;
  reducedMotion: boolean;
  onComplete: () => void;
}

// Show preloader only on initial session visit, never blocking SPA route re-entry
let hasCompletedInitialPreload = false;

export function Preloader({
  sceneReady,
  reducedMotion,
  onComplete,
}: PreloaderProps) {
  const [skip] = useState(() => hasCompletedInitialPreload || reducedMotion);
  const [progress, setProgress] = useState(skip ? 100 : 0);
  const [exiting, setExiting] = useState(false);
  const [done, setDone] = useState(skip);

  useEffect(() => {
    if (skip) {
      hasCompletedInitialPreload = true;
      const id = setTimeout(() => {
        onComplete();
      }, 0);
      return () => clearTimeout(id);
    }

    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const cap = sceneReady || elapsed > 1100 ? 100 : 88;
      const target = Math.min(cap, Math.round((elapsed / 900) * 100));

      setProgress((prev) => Math.max(prev, target));

      if (target >= 100) {
        hasCompletedInitialPreload = true;
        setTimeout(() => {
          setExiting(true);
          setTimeout(() => {
            setDone(true);
            onComplete();
          }, 520);
        }, 140);
        return;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [sceneReady, skip, onComplete]);

  if (done || skip) return null;

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-between bg-[#151412] px-6 py-10 text-[#F8F5EF] transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${
        exiting ? "-translate-y-full" : "translate-y-0"
      }`}
      aria-live="polite"
      aria-label="Loading LUMORA experience"
    >
      <div className="meta-label text-[#B89550]/80">LUMORA LAB · 30 ML</div>

      <div className="flex flex-col items-center text-center">
        <span className="font-editorial text-4xl tracking-[0.32em] text-[#F8F5EF] sm:text-5xl">
          LUMORA
        </span>
        <span className="meta-label mt-4 text-[#F8F5EF]/60">
          VITAMIN C BRIGHTENING SERUM
        </span>
      </div>

      <div className="flex w-full max-w-xs flex-col items-center gap-3">
        <div className="h-px w-full overflow-hidden bg-[#F8F5EF]/15">
          <div
            className="h-full bg-[#B89550] transition-[width] duration-150 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        <span className="meta-label tabular-nums text-[#F8F5EF]/70">
          {String(progress).padStart(2, "0")}%
        </span>
      </div>
    </div>
  );
}
