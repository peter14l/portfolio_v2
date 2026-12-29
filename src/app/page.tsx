"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { PROFILE } from "@/data/profile";
import { preloadAllAssets } from "@/lib/assets";
import { scrollStore } from "@/lib/scrollStore";
import { MinimalNav } from "@/components/dom/MinimalNav";
import { Hero } from "@/components/dom/Hero";
import { ProjectsOverlay } from "@/components/dom/ProjectsOverlay";
import { About } from "@/components/dom/About";
import { BridgeOverlay } from "@/components/dom/BridgeOverlay";
import { ContactFooter } from "@/components/dom/ContactFooter";
import { ResumeModal } from "@/components/dom/ResumeModal";
import { CommandPalette } from "@/components/dom/CommandPalette";

const Scene = dynamic(
  () => import("@/components/canvas/Scene").then((m) => m.Scene),
  { ssr: false }
);

gsap.registerPlugin(ScrollTrigger);

const SECTION_IDS = ["top", "work", "about", "principles", "contact"];

export default function HomePage() {
  const router = useRouter();
  const trackRef = useRef<HTMLDivElement>(null);
  const lenisRef = useRef<Lenis | null>(null);

  const [activeSection, setActiveSection] = useState("top");
  const [theme, setTheme] = useState<"dark" | "paper">("dark");
  const [copied, setCopied] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === "dark" ? "paper" : "dark";
      scrollStore.theme = next;
      document.documentElement.setAttribute("data-theme", next);
      return next;
    });
  }, []);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setToastMessage(`Copied ${PROFILE.email}`);
      setTimeout(() => {
        setCopied(false);
        setToastMessage(null);
      }, 2400);
    } catch {
      setToastMessage(PROFILE.email);
      setTimeout(() => setToastMessage(null), 2400);
    }
  }, []);

  const scrollToSection = useCallback((id: string) => {
    if (id === "top") {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { duration: 1.0 });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }

    const el = document.getElementById(id);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -64, duration: 1.0 });
    } else {
      el.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  useEffect(() => {
    // Non-blocking background preload of 3D studio accents
    preloadAllAssets().catch(() => {});
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateFlags = () => {
      scrollStore.reducedMotion = mq.matches;
      scrollStore.isMobile = window.innerWidth < 768;
    };

    const onPointerMove = (e: PointerEvent) => {
      scrollStore.pointerX = (e.clientX / window.innerWidth) * 2 - 1;
      scrollStore.pointerY = -((e.clientY / window.innerHeight) * 2 - 1);
    };

    updateFlags();
    mq.addEventListener("change", updateFlags);
    window.addEventListener("resize", updateFlags);
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    return () => {
      mq.removeEventListener("change", updateFlags);
      window.removeEventListener("resize", updateFlags);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const lenis = new Lenis({
      duration: 1.1,
      smoothWheel: !scrollStore.reducedMotion,
      touchMultiplier: 1.25,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", (e) => {
      scrollStore.velocity = e.velocity ?? 0;
      ScrollTrigger.update();
    });

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const trigger = ScrollTrigger.create({
      trigger: track,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => {
        scrollStore.progress = self.progress;

        // Track which section is currently in view
        const midpoint = window.innerHeight * 0.35;
        let current = "top";
        for (const id of SECTION_IDS) {
          const el = document.getElementById(id);
          if (!el) continue;
          const rect = el.getBoundingClientRect();
          if (rect.top <= midpoint) {
            current = id;
          }
        }
        setActiveSection(current);
      },
    });

    return () => {
      trigger.kill();
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  return (
    <div className="relative bg-[var(--bg)] text-[var(--ink)]">
      {/* Subtle architectural grid & studio grain */}
      <div
        aria-hidden="true"
        className="fixed inset-0 z-10 pointer-events-none architectural-grid"
      />
      <div
        aria-hidden="true"
        className="fixed inset-0 z-10 pointer-events-none studio-grain"
      />

      {/* Ambient WebGL backdrop */}
      <Scene onNfcClick={handleCopyEmail} />

      <MinimalNav
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={toggleTheme}
        onNavigateSection={scrollToSection}
        onOpenResume={() => setResumeOpen(true)}
        onOpenCommandPalette={() => setPaletteOpen(true)}
      />

      <CommandPalette
        open={paletteOpen}
        onOpenChange={setPaletteOpen}
        theme={theme}
        onToggleTheme={toggleTheme}
        onNavigateSection={scrollToSection}
        onNavigateRoute={(href) => router.push(href)}
        onOpenResume={() => setResumeOpen(true)}
        onCopyEmail={handleCopyEmail}
      />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-20 right-6 md:right-12 z-40 glass-layer-1 px-4 py-3 mono-label text-[var(--ink)]"
        >
          {toastMessage}
        </div>
      )}

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />

      <main
        ref={trackRef}
        aria-label="Portfolio"
        className="relative z-20 pointer-events-none"
      >
        <Hero
          onNavigateSection={scrollToSection}
          onOpenResume={() => setResumeOpen(true)}
        />
        <ProjectsOverlay />
        <About />
        <BridgeOverlay />
        <ContactFooter
          copied={copied}
          onCopyEmail={handleCopyEmail}
          onOpenResume={() => setResumeOpen(true)}
        />
      </main>
    </div>
  );
}
