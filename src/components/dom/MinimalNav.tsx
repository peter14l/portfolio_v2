"use client";

import Link from "next/link";
import { FileText, FolderGit2, Moon, Sun } from "lucide-react";
import { PROFILE } from "@/data/profile";

interface MinimalNavProps {
  activeSection: string;
  theme: "dark" | "paper";
  onToggleTheme: () => void;
  onNavigateSection: (id: string) => void;
  onOpenResume: () => void;
  onOpenCommandPalette?: () => void;
}

const NAV_ITEMS = [
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "principles", label: "Principles" },
  { id: "contact", label: "Contact" },
];

export function MinimalNav({
  activeSection,
  theme,
  onToggleTheme,
  onNavigateSection,
  onOpenResume,
  onOpenCommandPalette,
}: MinimalNavProps) {
  const isRepos = activeSection === "repos";

  return (
    <header
      className="fixed top-0 left-0 right-0 z-30 pointer-events-none border-b hairline-rule backdrop-blur-xl backdrop-saturate-150 transition-colors duration-300"
      style={{ backgroundColor: "var(--nav-bg)" }}
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 h-16 flex items-center justify-between gap-6">
        <button
          type="button"
          onClick={() => onNavigateSection("top")}
          className="pointer-events-auto flex items-center gap-2.5 group cursor-pointer"
        >
          <span className="w-2 h-2 rounded-full bg-[var(--accent)] transition-transform duration-300 group-hover:scale-125" />
          <span className="font-sans text-sm font-medium tracking-tight text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
            {PROFILE.name}
          </span>
        </button>

        <nav
          aria-label="Primary sections"
          className="pointer-events-auto hidden md:flex items-center gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigateSection(item.id)}
                className={`text-sm font-sans transition-colors cursor-pointer ${
                  isActive
                    ? "text-[var(--ink)] font-medium"
                    : "text-[var(--ink-dim)] hover:text-[var(--ink)]"
                }`}
              >
                {item.label}
              </button>
            );
          })}

          <Link
            href="/repos"
            className={`text-sm font-sans transition-colors inline-flex items-center gap-1.5 ${
              isRepos
                ? "text-[var(--accent)] font-medium"
                : "text-[var(--ink-dim)] hover:text-[var(--ink)]"
            }`}
          >
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>All Repos</span>
          </Link>
        </nav>

        <div className="pointer-events-auto flex items-center gap-3">
          <Link
            href="/repos"
            className="md:hidden inline-flex items-center gap-1.5 h-8 px-2.5 rounded-full border hairline-rule bg-[var(--surface-2)] text-xs font-sans font-medium text-[var(--ink-muted)] hover:text-[var(--ink)] hover:border-[var(--accent)] transition-colors"
          >
            <FolderGit2 className="w-3.5 h-3.5 text-[var(--accent)]" />
            <span>Repos</span>
          </Link>

          {onOpenCommandPalette && (
            <button
              type="button"
              onClick={onOpenCommandPalette}
              aria-label="Open command palette"
              className="hidden lg:inline-flex items-center gap-1.5 h-8 px-2.5 rounded-full border hairline-rule bg-[var(--surface-2)] mono-label text-[10px] text-[var(--ink-dim)] hover:text-[var(--ink)] hover:border-[var(--accent)] transition-colors cursor-pointer"
            >
              <span>Ctrl K</span>
            </button>
          )}

          <button
            type="button"
            onClick={onOpenResume}
            className="hidden sm:inline-flex items-center gap-1.5 h-8 px-3 rounded-full border hairline-rule bg-[var(--surface-2)] text-xs font-sans font-medium text-[var(--ink-muted)] hover:text-[var(--ink)] hover:border-[var(--accent)] transition-colors cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5 text-[var(--accent)]" />
            <span>Resume</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "Warm Paper" : "Dark Studio"} theme`}
            className="h-8 px-2.5 rounded-full border hairline-rule flex items-center gap-2 bg-[var(--surface-2)] hover:border-[var(--accent)] transition-colors cursor-pointer"
          >
            <Sun
              className={`w-3.5 h-3.5 transition-opacity ${
                theme === "paper"
                  ? "text-[var(--accent)] opacity-100"
                  : "text-[var(--ink-dim)] opacity-50"
              }`}
            />
            <Moon
              className={`w-3.5 h-3.5 transition-opacity ${
                theme === "dark"
                  ? "text-[var(--accent)] opacity-100"
                  : "text-[var(--ink-dim)] opacity-50"
              }`}
            />
          </button>
        </div>
      </div>
    </header>
  );
}
