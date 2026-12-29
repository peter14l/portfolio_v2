"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { PROFILE } from "@/data/profile";
import { scrollStore } from "@/lib/scrollStore";
import { MinimalNav } from "./MinimalNav";
import { ResumeModal } from "./ResumeModal";
import { CommandPalette } from "./CommandPalette";

interface ReposPageShellProps {
  children: React.ReactNode;
}

export function ReposPageShell({ children }: ReposPageShellProps) {
  const router = useRouter();
  const [theme, setTheme] = useState<"dark" | "paper">("dark");
  const [resumeOpen, setResumeOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    const current = document.documentElement.getAttribute("data-theme");
    if (current === "paper" || current === "dark") {
      setTheme(current);
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === "dark" ? "paper" : "dark";
      scrollStore.theme = next;
      document.documentElement.setAttribute("data-theme", next);
      return next;
    });
  }, []);

  const handleNavigateSection = useCallback(
    (id: string) => {
      router.push(id === "top" ? "/" : `/#${id}`);
    },
    [router]
  );

  return (
    <div className="relative min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      <div
        aria-hidden="true"
        className="fixed inset-0 z-10 pointer-events-none architectural-grid"
      />
      <div
        aria-hidden="true"
        className="fixed inset-0 z-10 pointer-events-none studio-grain"
      />

      <MinimalNav
        activeSection="repos"
        theme={theme}
        onToggleTheme={toggleTheme}
        onNavigateSection={handleNavigateSection}
        onOpenResume={() => setResumeOpen(true)}
        onOpenCommandPalette={() => setPaletteOpen(true)}
      />

      <CommandPalette
        open={paletteOpen}
        onOpenChange={setPaletteOpen}
        theme={theme}
        onToggleTheme={toggleTheme}
        onNavigateSection={handleNavigateSection}
        onNavigateRoute={(href) => router.push(href)}
        onOpenResume={() => setResumeOpen(true)}
        onCopyEmail={() => navigator.clipboard.writeText(PROFILE.email).catch(() => {})}
      />

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />

      <main className="relative z-20">{children}</main>
    </div>
  );
}
