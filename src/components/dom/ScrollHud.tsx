"use client";

interface ScrollHudProps {
  progress: number;
  activeChapter: number;
  toastMessage: string | null;
  onNavigate: (targetProgress: number) => void;
}

const RAIL_CHAPTERS = [
  { label: "Arrival", num: "00", progress: 0.0 },
  { label: "Hardware", num: "01", progress: 0.22 },
  { label: "Craft", num: "02", progress: 0.39 },
  { label: "Work", num: "03", progress: 0.52 },
  { label: "Principles", num: "04", progress: 0.8 },
  { label: "Contact", num: "05", progress: 0.96 },
];

export function ScrollHud({
  progress,
  activeChapter,
  toastMessage,
  onNavigate,
}: ScrollHudProps) {
  return (
    <>
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-20 right-6 md:right-12 z-40 glass-layer-1 px-4 py-3 mono-label text-[var(--ink)]"
        >
          {toastMessage}
        </div>
      )}

      {/* Subtle right-side vertical chapter rail (desktop) */}
      <nav
        aria-label="Chapter rail"
        className="fixed right-5 top-1/2 -translate-y-1/2 z-30 hidden lg:flex flex-col items-end gap-3 pointer-events-auto"
      >
        {RAIL_CHAPTERS.map((item, idx) => {
          const active = activeChapter === idx;
          return (
            <button
              key={item.num}
              type="button"
              onClick={() => onNavigate(item.progress)}
              aria-label={`Jump to ${item.num} ${item.label}`}
              className="group flex items-center gap-2.5 py-0.5 cursor-pointer"
            >
              <span
                className={`mono-label text-[10px] transition-all duration-200 ${
                  active
                    ? "opacity-100 text-[var(--accent)] translate-x-0"
                    : "opacity-0 group-hover:opacity-100 text-[var(--ink-muted)] translate-x-1 group-hover:translate-x-0"
                }`}
              >
                {item.num} · {item.label}
              </span>
              <span
                className={`block rounded-full transition-all duration-300 ${
                  active
                    ? "w-5 h-1.5 bg-[var(--accent)]"
                    : "w-1.5 h-1.5 bg-[var(--line-strong)] group-hover:bg-[var(--ink-muted)]"
                }`}
              />
            </button>
          );
        })}

        <div className="mt-2 pt-2 border-t hairline-rule mono-label text-[10px] text-[var(--ink-dim)]">
          {String(Math.round(progress * 100)).padStart(2, "0")}%
        </div>
      </nav>
    </>
  );
}
