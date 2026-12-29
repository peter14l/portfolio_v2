"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowDownRight, FileText, GitBranch, Linkedin } from "lucide-react";
import { PROFILE } from "@/data/profile";

interface HeroProps {
  onNavigateSection: (id: string) => void;
  onOpenResume: () => void;
}

export function Hero({ onNavigateSection, onOpenResume }: HeroProps) {
  const scopeRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const scope = scopeRef.current;
    if (!scope) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-hero-reveal]", {
        y: 22,
        opacity: 0,
        duration: 0.75,
        stagger: 0.07,
        ease: "power3.out",
        clearProps: "transform",
      });
    }, scope);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="top"
      ref={scopeRef}
      aria-label="Introduction"
      className="relative w-full min-h-[88svh] flex flex-col justify-between border-b hairline-rule overflow-x-clip"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{ background: "var(--scrim-hero)" }}
      />

      <div className="h-16" />

      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-6 md:px-12 py-12 md:py-16 my-auto">
        <div className="max-w-2xl pointer-events-auto">
          <div
            data-hero-reveal
            className="flex flex-wrap items-center gap-3 mb-6"
          >
            <div className="w-10 h-10 rounded-full overflow-hidden border border-[var(--accent)]/50 bg-[var(--surface-2)] shrink-0">
              <img
                src="/images/portrait.png"
                alt={PROFILE.name}
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div>
              <div className="mono-label text-[var(--accent)]">
                {PROFILE.role}
              </div>
              <div className="text-xs text-[var(--ink-muted)] mt-0.5">
                {PROFILE.education.institution} · {PROFILE.location}
              </div>
            </div>
          </div>

          <h1
            data-hero-reveal
            className="font-serif-display type-hero font-normal text-[var(--ink)]"
          >
            {PROFILE.name}
          </h1>

          <div
            data-hero-reveal
            className="mt-4 inline-flex items-center gap-3 px-4 py-2 rounded-lg border border-[#38BDF8]/55 bg-[#38BDF8]/12 shadow-[0_0_24px_rgba(56,189,248,0.16)]"
          >
            <span className="relative flex h-2.5 w-2.5 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#38BDF8] opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#38BDF8]" />
            </span>
            <span className="font-mono text-sm sm:text-base md:text-lg font-medium tracking-tight">
              <span className="text-[#38BDF8]">Always in beta;</span>{" "}
              <span className="text-[var(--ink)]">never in production</span>
            </span>
          </div>

          <p
            data-hero-reveal
            className="mt-4 font-serif-display text-2xl md:text-3xl text-[var(--ink-muted)] leading-snug"
          >
            Building <em className="italic text-[var(--accent)]">deterministic</em>{" "}
            systems from silicon to native UI.
          </p>

          <p
            data-hero-reveal
            className="mt-5 type-lead text-[var(--ink-muted)] max-w-[50ch]"
          >
            {PROFILE.positioning}
          </p>

          <div
            data-hero-reveal
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <button
              type="button"
              onClick={() => onNavigateSection("work")}
              className="editorial-btn-primary px-5 py-3 inline-flex items-center gap-2 cursor-pointer"
            >
              <span>View Selected Work</span>
              <ArrowDownRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onOpenResume}
              className="editorial-btn px-5 py-3 inline-flex items-center gap-2 cursor-pointer"
            >
              <FileText className="w-4 h-4 text-[var(--accent)]" />
              <span>Resume / CV</span>
            </button>

            <a
              href="https://github.com/peter14l"
              target="_blank"
              rel="noreferrer"
              className="editorial-btn px-5 py-3 inline-flex items-center gap-2"
            >
              <GitBranch className="w-4 h-4 text-[var(--accent)]" />
              <span>GitHub</span>
            </a>

            <a
              href="https://www.linkedin.com/in/shreyassengupta2501/"
              target="_blank"
              rel="noreferrer"
              className="editorial-btn px-5 py-3 inline-flex items-center gap-2"
            >
              <Linkedin className="w-4 h-4 text-[var(--accent)]" />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>
      </div>

      <div className="relative z-10 w-full border-t hairline-rule">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-4 flex flex-wrap items-center justify-between gap-4 mono-label text-[var(--ink-dim)]">
          <span>SYSTEMVERILOG · RUST · C++20 · WINUI 3 · KOTLIN</span>
          <span className="text-[var(--ink-muted)]">{PROFILE.availability}</span>
        </div>
      </div>
    </section>
  );
}
