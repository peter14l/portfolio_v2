"use client";

import { useEffect, useState } from "react";

interface PreloaderProps {
  progress: number;
  ready: boolean;
}

export function Preloader({ progress, ready }: PreloaderProps) {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    if (!ready) return;
    const timer = setTimeout(() => setHidden(true), 480);
    return () => clearTimeout(timer);
  }, [ready]);

  if (hidden) return null;

  return (
    <div
      aria-hidden={ready}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[var(--bg)] transition-opacity duration-500 ${
        ready ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <div className="w-full max-w-xs px-6">
        <div className="flex items-center justify-between mono-label text-[var(--ink-muted)] mb-3">
          <span>INITIALIZING STUDIO</span>
          <span className="text-[var(--accent)] tabular-nums">{progress}%</span>
        </div>

        <div className="h-[1px] w-full bg-[var(--line-strong)] overflow-hidden">
          <div
            className="h-full bg-[var(--ink)] transition-all duration-200 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="mt-3 flex items-center justify-between mono-label text-[var(--ink-dim)]">
          <span>GLTF + DRACO</span>
          <span>{progress < 100 ? "LOADING" : "READY"}</span>
        </div>
      </div>
    </div>
  );
}
