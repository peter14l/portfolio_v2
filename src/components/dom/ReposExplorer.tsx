"use client";

import { useMemo, useState } from "react";
import {
  ArrowLeft,
  ExternalLink,
  GitBranch,
  GitFork,
  Globe,
  Lock,
  Search,
  Star,
} from "lucide-react";
import Link from "next/link";
import type { GitHubRepo } from "@/lib/github";
import { PROFILE } from "@/data/profile";

interface ReposExplorerProps {
  repos: GitHubRepo[];
  includesPrivate: boolean;
  error: string | null;
}

type VisibilityFilter = "All" | "Public" | "Private";
type SortOption = "updated" | "stars" | "name";

function formatRelativeDate(iso: string): string {
  const date = new Date(iso);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function ReposExplorer({
  repos,
  includesPrivate,
  error,
}: ReposExplorerProps) {
  const [query, setQuery] = useState("");
  const [visibility, setVisibility] = useState<VisibilityFilter>("All");
  const [language, setLanguage] = useState<string>("All");
  const [sortBy, setSortBy] = useState<SortOption>("updated");
  const [includeForks, setIncludeForks] = useState(false);

  const languages = useMemo(() => {
    const counts = new Map<string, number>();
    for (const r of repos) {
      if (!includeForks && r.isFork) continue;
      if (r.language) {
        counts.set(r.language, (counts.get(r.language) ?? 0) + 1);
      }
    }
    return [
      "All",
      ...Array.from(counts.entries())
        .sort((a, b) => b[1] - a[1])
        .map(([lang]) => lang),
    ];
  }, [repos, includeForks]);

  const counts = useMemo(() => {
    const base = includeForks ? repos : repos.filter((r) => !r.isFork);
    const priv = base.filter((r) => r.isPrivate).length;
    const pub = base.length - priv;
    return { total: base.length, pub, priv };
  }, [repos, includeForks]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = repos.filter((r) => {
      if (!includeForks && r.isFork) return false;
      if (visibility === "Public" && r.isPrivate) return false;
      if (visibility === "Private" && !r.isPrivate) return false;
      if (language !== "All" && r.language !== language) return false;

      if (q) {
        const hay = [
          r.name,
          r.description ?? "",
          r.language ?? "",
          ...r.topics,
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return list.sort((a, b) => {
      if (sortBy === "stars") return b.stars - a.stars;
      if (sortBy === "name") return a.name.localeCompare(b.name);
      return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
    });
  }, [repos, includeForks, visibility, language, query, sortBy]);

  return (
    <div className="max-w-[1440px] mx-auto px-6 md:px-12 pt-28 pb-20">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b hairline-rule">
        <div>
          <Link
            href="/"
            className="inline-flex items-center gap-2 mono-label text-[var(--ink-muted)] hover:text-[var(--accent)] transition-colors mb-4"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Portfolio</span>
          </Link>

          <h1 className="font-serif-display type-h2 font-normal text-[var(--ink)]">
            Complete Repository <em className="italic text-[var(--accent)]">Index</em>
          </h1>
          <p className="mt-2 type-body text-[var(--ink-muted)] max-w-[56ch]">
            Every repository under <span className="font-mono text-sm text-[var(--ink)]">@{PROFILE.handle}</span>
            {includesPrivate ? " — including private systems and experiments." : "."}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="glass-layer-2 px-4 py-2.5">
            <div className="mono-label text-[10px] text-[var(--ink-dim)]">TOTAL</div>
            <div className="font-mono text-lg font-semibold text-[var(--ink)] tabular-nums">
              {counts.total}
            </div>
          </div>
          <div className="glass-layer-2 px-4 py-2.5">
            <div className="mono-label text-[10px] text-[var(--ink-dim)]">PUBLIC</div>
            <div className="font-mono text-lg font-semibold text-[var(--ink)] tabular-nums">
              {counts.pub}
            </div>
          </div>
          <div className="glass-layer-2 px-4 py-2.5">
            <div className="mono-label text-[10px] text-[var(--ink-dim)]">PRIVATE</div>
            <div className="font-mono text-lg font-semibold text-[var(--accent)] tabular-nums">
              {counts.priv}
            </div>
          </div>
        </div>
      </div>

      {/* Notices */}
      {error && (
        <div className="mt-6 glass-layer-1 p-4 border-red-500/40 text-sm text-[var(--ink-muted)]">
          Could not load repositories from GitHub ({error}).
        </div>
      )}

      {!includesPrivate && !error && (
        <div className="mt-6 glass-layer-2 px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--ink-muted)]">
          <div className="flex items-center gap-2">
            <Lock className="w-3.5 h-3.5 text-[var(--accent)] shrink-0" />
            <span>
              Showing public repositories only. Add <code className="font-mono text-[var(--ink)]">GITHUB_TOKEN</code> to <code className="font-mono text-[var(--ink)]">.env.local</code> to include private repositories.
            </span>
          </div>
        </div>
      )}

      {/* Filter & Search Bar */}
      <div className="mt-8 glass-layer-1 p-4 md:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="w-4 h-4 text-[var(--ink-dim)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search repositories, languages, topics..."
            aria-label="Search repositories"
            className="w-full pl-10 pr-4 py-2 rounded-lg border hairline-rule bg-[var(--bg)]/80 text-sm text-[var(--ink)] placeholder:text-[var(--ink-dim)] focus:outline-none focus:border-[var(--accent)]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Visibility tabs */}
          <div className="inline-flex rounded-lg border hairline-rule bg-[var(--bg)]/70 p-0.5">
            {(["All", "Public", "Private"] as VisibilityFilter[]).map((v) => {
              const active = visibility === v;
              return (
                <button
                  key={v}
                  type="button"
                  onClick={() => setVisibility(v)}
                  className={`px-3 py-1.5 rounded-md text-xs font-sans font-medium transition-colors cursor-pointer ${
                    active
                      ? "bg-[var(--accent)] text-white"
                      : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                  }`}
                >
                  {v}
                </button>
              );
            })}
          </div>

          {/* Language select */}
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            aria-label="Filter by language"
            className="px-3 py-2 rounded-lg border hairline-rule bg-[var(--bg)]/80 text-xs font-sans text-[var(--ink)] focus:outline-none focus:border-[var(--accent)] cursor-pointer"
          >
            {languages.map((lang) => (
              <option key={lang} value={lang}>
                {lang === "All" ? "All Languages" : lang}
              </option>
            ))}
          </select>

          {/* Sort select */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            aria-label="Sort repositories"
            className="px-3 py-2 rounded-lg border hairline-rule bg-[var(--bg)]/80 text-xs font-sans text-[var(--ink)] focus:outline-none focus:border-[var(--accent)] cursor-pointer"
          >
            <option value="updated">Recently Updated</option>
            <option value="stars">Most Stars</option>
            <option value="name">Name (A–Z)</option>
          </select>

          {/* Forks toggle */}
          <button
            type="button"
            onClick={() => setIncludeForks((f) => !f)}
            className={`px-3 py-2 rounded-lg border text-xs font-sans inline-flex items-center gap-1.5 transition-colors cursor-pointer ${
              includeForks
                ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--ink)]"
                : "border-[var(--line)] bg-[var(--bg)]/70 text-[var(--ink-muted)] hover:text-[var(--ink)]"
            }`}
          >
            <GitFork className="w-3.5 h-3.5" />
            <span>Include Forks</span>
          </button>
        </div>
      </div>

      {/* Results count */}
      <div className="mt-5 mb-4 flex items-center justify-between mono-label text-[11px] text-[var(--ink-dim)]">
        <span>SHOWING {filtered.length} REPOSITORIES</span>
        <span>{PROFILE.tagline}</span>
      </div>

      {/* Repository Grid */}
      {filtered.length === 0 ? (
        <div className="glass-layer-2 p-10 text-center text-sm text-[var(--ink-muted)]">
          No repositories match the current filters.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((repo) => (
            <article
              key={repo.id}
              className="glass-layer-2 backdrop-blur-xl p-5 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full border mono-label text-[10px] ${
                      repo.isPrivate
                        ? "border-[var(--accent)]/45 bg-[var(--accent-soft)] text-[var(--accent)]"
                        : "border-[var(--line)] bg-[var(--surface-2)] text-[var(--ink-muted)]"
                    }`}
                  >
                    {repo.isPrivate ? (
                      <>
                        <Lock className="w-2.5 h-2.5" />
                        <span>Private</span>
                      </>
                    ) : (
                      <>
                        <Globe className="w-2.5 h-2.5" />
                        <span>Public</span>
                      </>
                    )}
                  </span>

                  <div className="flex items-center gap-2 mono-label text-[10px] text-[var(--ink-dim)]">
                    {repo.isFork && <span>FORK</span>}
                    {repo.isArchived && <span>ARCHIVED</span>}
                    {repo.language && <span>{repo.language}</span>}
                  </div>
                </div>

                <h2 className="mt-3 font-serif-display text-xl text-[var(--ink)] break-words">
                  {repo.name}
                </h2>

                <p className="mt-1.5 text-sm text-[var(--ink-muted)] leading-relaxed line-clamp-3">
                  {repo.description || "No description provided."}
                </p>

                {repo.topics.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {repo.topics.slice(0, 4).map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 rounded border hairline-rule bg-[var(--bg)]/50 mono-label text-[9px] text-[var(--ink-dim)]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="pt-3 border-t hairline-rule flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 mono-label text-[10px] text-[var(--ink-dim)]">
                  {!repo.isPrivate && repo.stars > 0 && (
                    <span className="inline-flex items-center gap-1 text-[var(--ink-muted)]">
                      <Star className="w-3 h-3 text-[var(--accent)]" />
                      {repo.stars}
                    </span>
                  )}
                  <span>Updated {formatRelativeDate(repo.updatedAt)}</span>
                </div>

                {repo.isPrivate ? (
                  <span className="mono-label text-[10px] text-[var(--ink-dim)] inline-flex items-center gap-1">
                    <Lock className="w-3 h-3" />
                    <span>Restricted</span>
                  </span>
                ) : (
                  <div className="flex items-center gap-2">
                    {repo.homepage && (
                      <a
                        href={repo.homepage}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Open ${repo.name} homepage`}
                        className="p-2 rounded-lg border hairline-rule bg-[var(--bg)] text-[var(--ink-muted)] hover:text-[var(--accent)] hover:border-[var(--accent)] transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                    {repo.url && (
                      <a
                        href={repo.url}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Open ${repo.name} on GitHub`}
                        className="p-2 rounded-lg border hairline-rule bg-[var(--bg)] text-[var(--ink-muted)] hover:text-[var(--accent)] hover:border-[var(--accent)] transition-colors"
                      >
                        <GitBranch className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
