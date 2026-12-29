"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

interface CurtainRevealProps {
  totalCount: number;
  includesPrivate: boolean;
}

export function CurtainReveal({ totalCount, includesPrivate }: CurtainRevealProps) {
  const [done, setDone] = useState(false);
  const dimmerRef = useRef<HTMLDivElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const seamRef = useRef<HTMLDivElement>(null);
  const topBoltRef = useRef<HTMLDivElement>(null);
  const bottomBoltRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDone(true);
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => setDone(true),
    });

    // Stage 1: Mechanical unlatch — bolts retract & center seam unclamps
    tl.to([topBoltRef.current, bottomBoltRef.current], {
      scaleY: 0.15,
      opacity: 0,
      duration: 0.22,
      delay: 0.14,
      ease: "power2.in",
    })
      .to(
        seamRef.current,
        {
          opacity: 0,
          scale: 0.94,
          duration: 0.22,
          ease: "power2.in",
        },
        "<0.05"
      )
      // Stage 2: Heavy weighted breakaway + light spill onto the page underneath
      .to(
        leftRef.current,
        {
          xPercent: -104,
          duration: 0.95,
          ease: "power4.inOut",
        },
        "-=0.04"
      )
      .to(
        rightRef.current,
        {
          xPercent: 104,
          duration: 0.95,
          ease: "power4.inOut",
        },
        "<"
      )
      .to(
        dimmerRef.current,
        {
          opacity: 0,
          duration: 0.85,
          ease: "power2.out",
        },
        "<0.12"
      );

    return () => {
      tl.kill();
    };
  }, []);

  if (done) return null;

  const brushedSteelStyle: React.CSSProperties = {
    backgroundImage: [
      "repeating-linear-gradient(0deg, rgba(255,255,255,0.018) 0px, rgba(255,255,255,0.018) 1px, transparent 1px, transparent 3px)",
      "linear-gradient(135deg, #171a20 0%, #0d0f13 52%, #14171d 100%)",
    ].join(", "),
  };

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-50 pointer-events-none overflow-hidden"
    >
      {/* Dynamic ambient shadow underneath the shutters (brightens as gap widens) */}
      <div
        ref={dimmerRef}
        className="fixed inset-0 bg-black/75 will-change-[opacity]"
      />

      {/* Left brushed anodized steel shutter */}
      <div
        ref={leftRef}
        style={brushedSteelStyle}
        className="fixed inset-y-0 left-0 w-1/2 border-r border-[var(--accent)]/50 shadow-[28px_0_70px_rgba(0,0,0,0.88)] will-change-transform flex items-center justify-end"
      >
        {/* Inner machined bevel */}
        <div className="h-full w-3 border-l border-white/[0.04] bg-gradient-to-r from-transparent to-white/[0.03]" />
      </div>

      {/* Right brushed anodized steel shutter */}
      <div
        ref={rightRef}
        style={brushedSteelStyle}
        className="fixed inset-y-0 right-0 w-1/2 border-l border-[var(--accent)]/50 shadow-[-28px_0_70px_rgba(0,0,0,0.88)] will-change-transform flex items-center justify-start"
      >
        {/* Inner machined bevel */}
        <div className="h-full w-3 border-r border-white/[0.04] bg-gradient-to-l from-transparent to-white/[0.03]" />
      </div>

      {/* Top & bottom mechanical latch bolts */}
      <div
        ref={topBoltRef}
        className="fixed top-0 left-1/2 -translate-x-1/2 w-[3px] h-14 bg-gradient-to-b from-[var(--accent)] to-[var(--accent)]/20 origin-top"
      />
      <div
        ref={bottomBoltRef}
        className="fixed bottom-0 left-1/2 -translate-x-1/2 w-[3px] h-14 bg-gradient-to-t from-[var(--accent)] to-[var(--accent)]/20 origin-bottom"
      />

      {/* Center copper seam & repository latch badge */}
      <div
        ref={seamRef}
        className="fixed inset-0 flex flex-col items-center justify-center px-6 text-center"
      >
        <div className="px-5 py-2.5 rounded-full border border-[var(--accent)]/60 bg-[#0e1014]/95 shadow-[0_0_32px_rgba(209,122,75,0.18)]">
          <span className="mono-label text-[11px] text-[var(--accent)]">
            UNLATCHING {totalCount} REPOSITORIES
          </span>
          <span className="mx-2 text-[#6b665d]">·</span>
          <span className="mono-label text-[10px] text-[#b5afa3]">
            {includesPrivate ? "PUBLIC + PRIVATE" : "PUBLIC INDEX"}
          </span>
        </div>
      </div>
    </div>
  );
}
