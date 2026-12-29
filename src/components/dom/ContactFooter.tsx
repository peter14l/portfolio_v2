"use client";

import { ArrowUpRight, Check, Copy, FileText, Mail } from "lucide-react";
import { PROFILE } from "@/data/profile";

interface ContactFooterProps {
  copied: boolean;
  onCopyEmail: () => void;
  onOpenResume: () => void;
}

export function ContactFooter({
  copied,
  onCopyEmail,
  onOpenResume,
}: ContactFooterProps) {
  return (
    <footer
      id="contact"
      aria-label="Contact"
      className="relative py-16 md:py-24"
    >
      <div className="max-w-[1440px] w-full mx-auto px-6 md:px-12">
        <div className="glass-layer-1 p-7 md:p-10 flex flex-col lg:flex-row lg:items-end justify-between gap-8 pointer-events-auto max-w-4xl">
          <div className="max-w-xl flex items-start gap-4 sm:gap-5">
            <div className="relative shrink-0 mt-1">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full overflow-hidden border border-[var(--accent)]/45 bg-[var(--surface-2)]">
                <img
                  src="/images/portrait.png"
                  alt={PROFILE.name}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <span
                aria-hidden="true"
                className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-[var(--accent)] ring-2 ring-[var(--bg)]"
              />
            </div>

            <div>
              <p className="mono-label text-[var(--accent)]">Contact</p>
              <h2 className="mt-2 font-serif-display type-h2 font-normal text-[var(--ink)]">
                Let&apos;s build something{" "}
                <em className="italic text-[var(--ink-muted)]">enduring</em>.
              </h2>
              <p className="mt-2.5 text-sm text-[var(--ink-muted)]">
                {PROFILE.availability} — {PROFILE.location}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${PROFILE.email}`}
              className="editorial-btn-primary px-4 py-3 inline-flex items-center gap-2 text-xs"
            >
              <Mail className="w-4 h-4" />
              <span>Email Me</span>
            </a>

            <button
              type="button"
              onClick={onCopyEmail}
              className="editorial-btn px-4 py-3 inline-flex items-center gap-2.5 cursor-pointer"
            >
              {copied ? (
                <Check className="w-4 h-4 text-[var(--accent)]" />
              ) : (
                <Copy className="w-4 h-4 text-[var(--accent)]" />
              )}
              <span className="font-mono text-xs">
                {copied ? "Copied" : PROFILE.email}
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenResume}
              className="editorial-btn px-4 py-3 inline-flex items-center gap-2 text-xs cursor-pointer"
            >
              <FileText className="w-4 h-4 text-[var(--accent)]" />
              <span>Resume</span>
            </button>
          </div>
        </div>

        <div className="mt-8 pt-5 border-t hairline-rule flex flex-col sm:flex-row sm:items-center justify-between gap-4 pointer-events-auto max-w-4xl">
          <div className="flex flex-wrap items-center gap-6">
            {PROFILE.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="text-sm font-medium text-[var(--ink-muted)] hover:text-[var(--accent)] transition-colors inline-flex items-center gap-1.5"
              >
                <span>{s.label}</span>
                <span className="mono-label text-[10px] text-[var(--ink-dim)]">
                  {s.handle}
                </span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="px-2.5 py-1 rounded-md border border-[#38BDF8]/45 bg-[#38BDF8]/10 font-mono text-xs font-medium text-[#38BDF8]">
              {PROFILE.tagline}
            </span>
            <p className="mono-label text-[var(--ink-dim)]">
              © {new Date().getFullYear()} {PROFILE.name}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
