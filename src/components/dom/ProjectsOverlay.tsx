"use client";

import { useState } from "react";
import { ExternalLink, GitBranch } from "lucide-react";
import { PROJECTS, type ProjectCategory } from "@/data/projects";
import { ProjectVisual } from "./ProjectVisual";

const CATEGORIES: ("All" | ProjectCategory)[] = [
  "All",
  "Silicon & Storage",
  "Native & Systems",
  "Agentic & Tooling",
];

export function ProjectsOverlay() {
  const [filter, setFilter] = useState<"All" | ProjectCategory>("All");

  const flagship = PROJECTS.filter((p) => p.featured);
  const additional = PROJECTS.filter(
    (p) => !p.featured && (filter === "All" || p.category === filter)
  );

  return (
    <section
      id="work"
      aria-label="Selected Work"
      className="relative border-b hairline-rule py-20 md:py-28"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 pointer-events-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="mono-label text-[var(--accent)]">
              Selected Work
            </span>
            <h2 className="mt-2 font-serif-display type-h2 font-normal text-[var(--ink)]">
              Flagship Systems &amp; <em className="italic text-[var(--ink-muted)]">Interfaces</em>
            </h2>
          </div>
          <p className="type-body text-[var(--ink-muted)] max-w-[42ch]">
            Production RTL, compressed memory &amp; storage engines, and native Windows/Android applications.
          </p>
        </div>

        {/* 2x2 Flagship Grid with Visual Diagrams */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {flagship.map((project) => (
            <article
              key={project.id}
              className="glass-layer-1 p-6 md:p-7 flex flex-col justify-between gap-5"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="mono-label text-[var(--accent)]">
                    {project.index} // {project.category}
                  </span>
                  <span className="mono-label text-[10px] text-[var(--ink-dim)]">
                    {project.language}
                  </span>
                </div>

                <ProjectVisual projectId={project.id} />

                <div>
                  <h3 className="font-serif-display text-2xl md:text-3xl text-[var(--ink)]">
                    {project.title}
                  </h3>
                  <p className="mono-label text-[11px] text-[var(--ink-dim)] mt-1">
                    {project.subtitle}
                  </p>
                  <p className="mt-3 type-body text-[var(--ink-muted)]">
                    {project.summary}
                  </p>
                </div>
              </div>

              <div className="space-y-4 pt-4 border-t hairline-rule">
                <dl className="grid grid-cols-2 gap-3">
                  {project.metrics.map((m) => (
                    <div key={m.label} className="glass-layer-2 px-3.5 py-2.5">
                      <dt className="mono-label text-[10px] text-[var(--ink-dim)]">
                        {m.label}
                      </dt>
                      <dd className="mt-0.5 font-sans text-sm font-medium text-[var(--ink)]">
                        {m.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md border hairline-rule bg-[var(--surface-2)] mono-label text-[10px] text-[var(--ink-muted)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-2">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="editorial-btn px-3.5 py-2 inline-flex items-center gap-2 text-xs"
                    >
                      <GitBranch className="w-3.5 h-3.5 text-[var(--accent)]" />
                      <span>Source</span>
                    </a>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="editorial-btn px-3.5 py-2 inline-flex items-center gap-2 text-xs"
                      >
                        <ExternalLink className="w-3.5 h-3.5 text-[var(--accent)]" />
                        <span>Live</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Scannable Archive / More Projects */}
        <div className="mt-14 pt-10 border-t hairline-rule">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <span className="mono-label text-[var(--ink-dim)]">
                MORE REPOSITORIES &amp; TOOLING
              </span>
              <h3 className="mt-1 font-serif-display text-xl text-[var(--ink)]">
                Additional Systems &amp; Developer Tools
              </h3>
            </div>

            <div className="flex flex-wrap gap-2">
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
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {additional.map((project) => (
              <div
                key={project.id}
                className="glass-layer-2 backdrop-blur-xl p-5 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="mono-label text-[10px] text-[var(--accent)]">
                      {project.category}
                    </span>
                    <span className="mono-label text-[10px] text-[var(--ink-dim)]">
                      {project.language}
                    </span>
                  </div>
                  <h4 className="mt-2 font-serif-display text-xl text-[var(--ink)]">
                    {project.title}
                  </h4>
                  <p className="mt-1.5 text-sm text-[var(--ink-muted)] leading-relaxed">
                    {project.summary}
                  </p>
                </div>

                <div className="pt-3 border-t hairline-rule flex items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="mono-label text-[10px] text-[var(--ink-dim)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Open ${project.title} on GitHub`}
                      className="p-2 rounded-lg border hairline-rule bg-[var(--bg)] text-[var(--ink-muted)] hover:text-[var(--accent)] hover:border-[var(--accent)] transition-colors"
                    >
                      <GitBranch className="w-3.5 h-3.5" />
                    </a>
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Open ${project.title} live site`}
                        className="p-2 rounded-lg border hairline-rule bg-[var(--bg)] text-[var(--ink-muted)] hover:text-[var(--accent)] hover:border-[var(--accent)] transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
