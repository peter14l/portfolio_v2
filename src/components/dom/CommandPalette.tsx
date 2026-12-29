"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Copy,
  FileText,
  FolderGit2,
  GitBranch,
  Home,
  Linkedin,
  Moon,
  Search,
  Sparkles,
  Sun,
} from "lucide-react";
import { PROFILE } from "@/data/profile";

export interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  theme: "dark" | "paper";
  onToggleTheme: () => void;
  onNavigateSection: (id: string) => void;
  onNavigateRoute: (href: string) => void;
  onOpenResume: () => void;
  onCopyEmail: () => void;
}

interface CommandItem {
  id: string;
  label: string;
  group: "Navigate" | "Actions" | "Links";
  hint?: string;
  icon: React.ReactNode;
  run: () => void;
}

export function CommandPalette({
  open,
  onOpenChange,
  theme,
  onToggleTheme,
  onNavigateSection,
  onNavigateRoute,
  onOpenResume,
  onCopyEmail,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenChange(!open);
      } else if (e.key === "Escape" && open) {
        onOpenChange(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onOpenChange]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 10);
    }
  }, [open]);

  const items: CommandItem[] = useMemo(
    () => [
      {
        id: "home",
        label: "Home / Arrival",
        group: "Navigate",
        hint: "/",
        icon: <Home className="w-4 h-4 text-[var(--accent)]" />,
        run: () => onNavigateSection("top"),
      },
      {
        id: "work",
        label: "Selected Work",
        group: "Navigate",
        hint: "#work",
        icon: <Sparkles className="w-4 h-4 text-[var(--accent)]" />,
        run: () => onNavigateSection("work"),
      },
      {
        id: "about",
        label: "About & Capabilities",
        group: "Navigate",
        hint: "#about",
        icon: <Sparkles className="w-4 h-4 text-[var(--ink-muted)]" />,
        run: () => onNavigateSection("about"),
      },
      {
        id: "principles",
        label: "Engineering Principles",
        group: "Navigate",
        hint: "#principles",
        icon: <Sparkles className="w-4 h-4 text-[var(--ink-muted)]" />,
        run: () => onNavigateSection("principles"),
      },
      {
        id: "contact",
        label: "Contact",
        group: "Navigate",
        hint: "#contact",
        icon: <Sparkles className="w-4 h-4 text-[var(--ink-muted)]" />,
        run: () => onNavigateSection("contact"),
      },
      {
        id: "repos",
        label: "All GitHub Repositories",
        group: "Navigate",
        hint: "/repos",
        icon: <FolderGit2 className="w-4 h-4 text-[var(--accent)]" />,
        run: () => onNavigateRoute("/repos"),
      },
      {
        id: "resume",
        label: "Open Resume / CV",
        group: "Actions",
        hint: "PDF",
        icon: <FileText className="w-4 h-4 text-[var(--accent)]" />,
        run: () => onOpenResume(),
      },
      {
        id: "copy-email",
        label: `Copy Email (${PROFILE.email})`,
        group: "Actions",
        hint: "Clipboard",
        icon: <Copy className="w-4 h-4 text-[var(--accent)]" />,
        run: () => onCopyEmail(),
      },
      {
        id: "theme",
        label: `Switch to ${theme === "dark" ? "Warm Paper" : "Dark Studio"} Theme`,
        group: "Actions",
        hint: "Theme",
        icon:
          theme === "dark" ? (
            <Sun className="w-4 h-4 text-[var(--accent)]" />
          ) : (
            <Moon className="w-4 h-4 text-[var(--accent)]" />
          ),
        run: () => onToggleTheme(),
      },
      {
        id: "github",
        label: "Open GitHub (@peter14l)",
        group: "Links",
        hint: "External",
        icon: <GitBranch className="w-4 h-4 text-[var(--ink-muted)]" />,
        run: () => window.open("https://github.com/peter14l", "_blank", "noreferrer"),
      },
      {
        id: "linkedin",
        label: "Open LinkedIn",
        group: "Links",
        hint: "External",
        icon: <Linkedin className="w-4 h-4 text-[var(--ink-muted)]" />,
        run: () =>
          window.open(
            "https://www.linkedin.com/in/shreyassengupta2501/",
            "_blank",
            "noreferrer"
          ),
      },
    ],
    [
      theme,
      onNavigateSection,
      onNavigateRoute,
      onOpenResume,
      onCopyEmail,
      onToggleTheme,
    ]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        (item.hint && item.hint.toLowerCase().includes(q))
    );
  }, [items, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  if (!open) return null;

  const execute = (item: CommandItem | undefined) => {
    if (!item) return;
    onOpenChange(false);
    item.run();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command Palette"
      className="fixed inset-0 z-50 flex items-start justify-center pt-[14vh] px-4 pointer-events-auto"
    >
      <div
        aria-hidden="true"
        onClick={() => onOpenChange(false)}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm"
      />

      <div className="relative z-10 w-full max-w-lg rounded-2xl border hairline-rule bg-[var(--bg)] shadow-2xl overflow-hidden">
        <div className="flex items-center gap-3 px-4 py-3.5 border-b hairline-rule">
          <Search className="w-4 h-4 text-[var(--accent)] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setSelectedIndex((i) =>
                  filtered.length ? (i + 1) % filtered.length : 0
                );
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setSelectedIndex((i) =>
                  filtered.length
                    ? (i - 1 + filtered.length) % filtered.length
                    : 0
                );
              } else if (e.key === "Enter") {
                e.preventDefault();
                execute(filtered[selectedIndex]);
              }
            }}
            placeholder="Type a command or jump to..."
            className="w-full bg-transparent text-sm text-[var(--ink)] placeholder:text-[var(--ink-dim)] focus:outline-none"
          />
          <kbd className="px-2 py-0.5 rounded border hairline-rule bg-[var(--surface-2)] mono-label text-[10px] text-[var(--ink-dim)]">
            ESC
          </kbd>
        </div>

        <div className="max-h-[55vh] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="py-8 text-center text-sm text-[var(--ink-dim)]">
              No matching commands.
            </div>
          ) : (
            filtered.map((item, idx) => {
              const active = idx === selectedIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setSelectedIndex(idx)}
                  onClick={() => execute(item)}
                  className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-left transition-colors cursor-pointer ${
                    active
                      ? "bg-[var(--accent-soft)] text-[var(--ink)]"
                      : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {item.icon}
                    <span className="text-sm font-sans truncate">
                      {item.label}
                    </span>
                  </div>
                  {item.hint && (
                    <span className="mono-label text-[10px] text-[var(--ink-dim)] shrink-0">
                      {item.hint}
                    </span>
                  )}
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
