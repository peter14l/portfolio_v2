"use client";

import { PROFILE } from "@/data/profile";

export function BridgeOverlay() {
  return (
    <section
      id="principles"
      aria-label="Engineering Principles"
      className="relative border-b hairline-rule py-20 md:py-24"
    >
      <div className="max-w-[1440px] w-full mx-auto px-6 md:px-12">
        <div className="max-w-4xl pointer-events-auto">
          <span className="mono-label text-[var(--accent)]">
            {PROFILE.principles.eyebrow}
          </span>

          <h2 className="mt-2 font-serif-display type-h2 font-normal text-[var(--ink)]">
            Designed for{" "}
            <em className="italic text-[var(--ink-muted)]">determinism</em>,
            not hype.
          </h2>

          <p className="mt-3 type-body text-[var(--ink-muted)] max-w-[54ch]">
            {PROFILE.principles.caption}
          </p>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
            {PROFILE.principles.items.map((item) => (
              <div
                key={item.code}
                className="glass-layer-1 p-5 flex flex-col justify-between gap-3"
              >
                <div>
                  <span className="mono-label text-[var(--accent)]">
                    {item.code}
                  </span>
                  <h3 className="mt-2 font-sans text-base font-semibold tracking-tight text-[var(--ink)]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
