"use client";

import { PROFILE } from "@/data/profile";

export function About() {
  return (
    <section
      id="about"
      aria-label="About and Capabilities"
      className="relative border-b hairline-rule py-20 md:py-28"
    >
      <div className="max-w-[1440px] w-full mx-auto px-6 md:px-12">
        <div className="max-w-3xl pointer-events-auto glass-layer-1 p-7 md:p-10">
          <span className="mono-label text-[var(--accent)]">
            {PROFILE.about.eyebrow}
          </span>

          <h2 className="mt-2 font-serif-display type-h2 font-normal text-[var(--ink)]">
            Built from the{" "}
            <em className="italic text-[var(--ink-muted)]">silicon</em> up.
          </h2>

          <div className="mt-6 flex flex-col sm:flex-row sm:items-start gap-6">
            <div className="group relative w-24 h-28 sm:w-28 sm:h-32 shrink-0 rounded-xl overflow-hidden border hairline-rule bg-[var(--surface-2)]">
              <img
                src="/images/portrait.png"
                alt={PROFILE.name}
                className="w-full h-full object-cover object-top grayscale-[15%] contrast-[1.04] group-hover:grayscale-0 group-hover:scale-[1.03] transition-all duration-500"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-black/70 to-transparent"
              />
              <span className="absolute bottom-2 left-2.5 mono-label text-[9px] text-[#F2EFE9]/90 tracking-[0.14em]">
                SXC · ECE
              </span>
            </div>

            <div className="space-y-3 type-body text-[var(--ink-muted)]">
              {PROFILE.about.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}

              <div className="pt-2">
                <div className="glass-layer-2 px-4 py-3">
                  <div className="mono-label text-[10px] text-[var(--accent)]">
                    EDUCATION
                  </div>
                  <div className="mt-1 font-sans text-sm font-semibold text-[var(--ink)]">
                    {PROFILE.education.degree}
                  </div>
                  <div className="text-xs text-[var(--ink-muted)] mt-0.5">
                    {PROFILE.education.institution} — {PROFILE.education.focus}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {PROFILE.about.capabilities.map((cap) => (
              <div
                key={cap.code}
                className="glass-layer-2 p-5 flex flex-col justify-between gap-3"
              >
                <div>
                  <span className="mono-label text-[var(--accent)]">
                    {cap.code}
                  </span>
                  <h3 className="mt-1.5 font-sans text-base font-semibold tracking-tight text-[var(--ink)]">
                    {cap.domain}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-muted)]">
                    {cap.focus}
                  </p>
                </div>

                <div className="pt-2 border-t hairline-rule flex flex-wrap gap-1.5">
                  {cap.stack.map((tech) => (
                    <span
                      key={tech}
                      className="mono-label text-[10px] text-[var(--ink-dim)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
