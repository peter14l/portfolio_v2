"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, GitBranch, X } from "lucide-react";
import {
  PROJECTS,
  type ProjectCategory,
} from "@/data/projects";

interface ArchiveDrawerProps {
  open: boolean;
  activeProjectIndex: number;
  onClose: () => void;
  onSelectProject: (index: number) => void;
}

const CATEGORIES: ("All" | ProjectCategory)[] = [
  "All",
  "Silicon & Storage",
  "Native & Systems",
  "Agentic & Tooling",
];

export function ArchiveDrawer({
  open,
  activeProjectIndex,
  onClose,
  onSelectProject,
}: ArchiveDrawerProps) {
  const [filter, setFilter] = useState<"All" | ProjectCategory>("All");

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const filtered = PROJECTS.map((p, idx) => ({ project: p, idx })).filter(
    ({ project }) => filter === "All" || project.category === filter
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Full Project Archive"
      className="fixed inset-0 z-50 flex justify-end pointer-events-auto"
    >
      <div
        aria-hidden="true"
        onClick={onClose}
        className="absolute inset-0 bg-black/55 backdrop-blur-sm"
      />

      <div className="relative z-10 w-full max-w-2xl h-full bg-[var(--bg)] border-l hairline-rule flex flex-col shadow-2xl">
        <div className="px-6 md:px-8 py-5 border-b hairline-rule flex items-center justify-between gap-4">
          <div>
            <span className="mono-label text-[var(--accent)]">
              03 // COMPLETE REPOSITORY INDEX
            </span>
            <h3 className="mt-1 font-serif-display text-2xl text-[var(--ink)]">
              All Selected Systems ({PROJECTS.length})
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close archive"
            className="p-2 rounded-lg border hairline-rule bg-[var(--surface-2)] text-[var(--ink-muted)] hover:text-[var(--ink)] hover:border-[var(--accent)] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Category Filter Pills */}
        <div className="px-6 md:px-8 py-3.5 border-b hairline-rule flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`px-3 py-1.5 rounded-full text-xs font-sans font-medium border transition-colors cursor-pointer ${
                  active
                    ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--ink)]"
                    : "border-[var(--line)] bg-[var(--surface-2)] text-[var(--ink-muted)] hover:text-[var(--ink)]"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Scrollable Project List */}
        <div className="flex-1 overflow-y-auto px-6 md:px-8 py-5 space-y-3">
          {filtered.map(({ project, idx }) => {
            const isSelected = idx === activeProjectIndex;
            return (
              <div
                key={project.id}
                className={`p-5 rounded-xl border transition-colors ${
                  isSelected
                    ? "border-[var(--accent)] bg-[var(--accent-soft)]"
                    : "border-[var(--line)] bg-[var(--surface-2)] hover:border-[var(--line-strong)]"
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => {
                      onSelectProject(idx);
                      onClose();
                    }}
                    className="text-left flex-1 cursor-pointer group"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="mono-label text-[10px] text-[var(--accent)]">
                        {project.index}
                      </span>
                      <span className="mono-label text-[10px] text-[var(--ink-dim)]">
                        {project.category}
                      </span>
                    </div>
                    <h4 className="mt-1 font-serif-display text-xl text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
                      {project.title}
                    </h4>
                    <p className="mt-1.5 text-sm text-[var(--ink-muted)] leading-relaxed">
                      {project.summary}
                    </p>
                  </button>

                  <div className="flex items-center gap-2 shrink-0">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Open ${project.title} on GitHub`}
                      className="p-2 rounded-lg border hairline-rule bg-[var(--bg)] text-[var(--ink-muted)] hover:text-[var(--accent)] hover:border-[var(--accent)] transition-colors"
                    >
                      <GitBranch className="w-4 h-4" />
                    </a>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Open ${project.title} live site`}
                        className="p-2 rounded-lg border hairline-rule bg-[var(--bg)] text-[var(--ink-muted)] hover:text-[var(--accent)] hover:border-[var(--accent)] transition-colors"
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>

                <div className="mt-3 pt-3 border-t hairline-rule flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="mono-label text-[10px] text-[var(--ink-dim)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
