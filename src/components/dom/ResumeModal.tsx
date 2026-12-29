"use client";

import { useEffect } from "react";
import { GitBranch, Linkedin, Printer, X } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { PROJECTS } from "@/data/projects";

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const flagship = PROJECTS.filter((p) => p.featured);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Resume and Curriculum Vitae"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 pointer-events-auto"
    >
      <div
        aria-hidden="true"
        onClick={onClose}
        className="absolute inset-0 bg-black/65 backdrop-blur-sm"
      />

      <div className="relative z-10 w-full max-w-3xl max-h-[90svh] bg-[var(--bg)] border hairline-rule rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        <div className="px-6 py-4 border-b hairline-rule flex items-center justify-between gap-4">
          <div>
            <span className="mono-label text-[var(--accent)]">CURRICULUM VITAE</span>
            <h2 className="font-serif-display text-xl text-[var(--ink)]">
              {PROFILE.name} — {PROFILE.role}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="editorial-btn px-3 py-1.5 inline-flex items-center gap-2 text-xs cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5 text-[var(--accent)]" />
              <span>Print / PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume"
              className="p-2 rounded-lg border hairline-rule bg-[var(--surface-2)] text-[var(--ink-muted)] hover:text-[var(--ink)] hover:border-[var(--accent)] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-7">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b hairline-rule">
            <div>
              <p className="text-sm text-[var(--ink-muted)]">{PROFILE.location}</p>
              <p className="text-sm text-[var(--ink)] mt-0.5">{PROFILE.email}</p>
            </div>
            <div className="flex flex-wrap items-center gap-2 self-start">
              <a
                href="https://github.com/peter14l"
                target="_blank"
                rel="noreferrer"
                className="editorial-btn px-3.5 py-2 inline-flex items-center gap-2 text-xs"
              >
                <GitBranch className="w-3.5 h-3.5 text-[var(--accent)]" />
                <span>github.com/peter14l</span>
              </a>
              <a
                href="https://www.linkedin.com/in/shreyassengupta2501/"
                target="_blank"
                rel="noreferrer"
                className="editorial-btn px-3.5 py-2 inline-flex items-center gap-2 text-xs"
              >
                <Linkedin className="w-3.5 h-3.5 text-[var(--accent)]" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>

          <div>
            <h3 className="mono-label text-[var(--accent)] mb-2">Education</h3>
            <div className="glass-layer-2 p-4">
              <div className="font-sans text-sm font-semibold text-[var(--ink)]">
                {PROFILE.education.degree}
              </div>
              <div className="text-sm text-[var(--ink-muted)] mt-0.5">
                {PROFILE.education.institution}
              </div>
              <div className="text-xs text-[var(--ink-dim)] mt-1">
                Focus: {PROFILE.education.focus}
              </div>
            </div>
          </div>

          <div>
            <h3 className="mono-label text-[var(--accent)] mb-3">Technical Capabilities</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {PROFILE.about.capabilities.map((cap) => (
                <div key={cap.code} className="glass-layer-2 p-4">
                  <div className="font-sans text-sm font-semibold text-[var(--ink)]">
                    {cap.domain}
                  </div>
                  <p className="text-xs text-[var(--ink-muted)] mt-1 leading-relaxed">
                    {cap.focus}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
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

          <div>
            <h3 className="mono-label text-[var(--accent)] mb-3">Selected Systems</h3>
            <div className="space-y-3">
              {flagship.map((p) => (
                <div key={p.id} className="glass-layer-2 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-sans text-sm font-semibold text-[var(--ink)]">
                      {p.title} — {p.subtitle}
                    </span>
                    <span className="mono-label text-[10px] text-[var(--accent)]">
                      {p.language}
                    </span>
                  </div>
                  <p className="text-xs text-[var(--ink-muted)] mt-1.5 leading-relaxed">
                    {p.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
