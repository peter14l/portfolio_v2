"use client";

interface ProjectVisualProps {
  projectId: string;
}

export function ProjectVisual({ projectId }: ProjectVisualProps) {
  switch (projectId) {
    case "aegis-one":
      return (
        <div className="relative h-40 w-full rounded-lg border hairline-rule bg-[var(--bg)]/85 p-4 flex flex-col justify-between overflow-hidden">
          <div className="flex items-center justify-between mono-label text-[10px] text-[var(--ink-dim)]">
            <span>RTL // TIERED CONTROLLER</span>
            <span className="text-[var(--accent)]">SYSTEMVERILOG</span>
          </div>
          <div className="grid grid-cols-3 items-center gap-2 my-auto">
            <div className="rounded border hairline-rule bg-[var(--surface-2)] px-2.5 py-2 text-center">
              <div className="mono-label text-[9px] text-[var(--ink-dim)]">HOST</div>
              <div className="mt-0.5 font-mono text-xs text-[var(--ink)]">AXI4 / Bus</div>
            </div>
            <div className="rounded border border-[var(--accent)]/50 bg-[var(--accent-soft)] px-2.5 py-2 text-center">
              <div className="mono-label text-[9px] text-[var(--accent)]">ARBITER</div>
              <div className="mt-0.5 font-mono text-xs text-[var(--ink)]">Tier Policy</div>
            </div>
            <div className="space-y-1.5">
              <div className="rounded border hairline-rule bg-[var(--surface-2)] px-2 py-1 text-center font-mono text-[10px] text-[var(--ink)]">
                DRAM (Fast)
              </div>
              <div className="rounded border hairline-rule bg-[var(--surface-2)] px-2 py-1 text-center font-mono text-[10px] text-[var(--ink-muted)]">
                Flash (Cap)
              </div>
            </div>
          </div>
          <div className="mono-label text-[9px] text-[var(--ink-dim)]">
            SYNTHESIZABLE IP · DETERMINISTIC MIGRATION
          </div>
        </div>
      );

    case "hyper-ram":
      return (
        <div className="relative h-40 w-full rounded-lg border hairline-rule bg-[var(--bg)]/85 p-4 flex flex-col justify-between overflow-hidden">
          <div className="flex items-center justify-between mono-label text-[10px] text-[var(--ink-dim)]">
            <span>PIPELINE // BDI PARALLEL</span>
            <span className="text-[#38BDF8]">&lt; 5ns</span>
          </div>
          <div className="flex items-center justify-between gap-2 my-auto">
            <div className="flex-1 rounded border hairline-rule bg-[var(--surface-2)] p-2 text-center">
              <div className="mono-label text-[9px] text-[var(--ink-dim)]">INPUT</div>
              <div className="mt-0.5 font-mono text-[11px] text-[var(--ink)]">Compressed</div>
            </div>
            <span className="font-mono text-xs text-[#38BDF8]">→</span>
            <div className="flex-1 rounded border border-[#38BDF8]/45 bg-[#38BDF8]/10 p-2 text-center">
              <div className="mono-label text-[9px] text-[#38BDF8]">BDI CORE</div>
              <div className="mt-0.5 font-mono text-[11px] text-[var(--ink)]">Decode</div>
            </div>
            <span className="font-mono text-xs text-[#38BDF8]">→</span>
            <div className="flex-1 rounded border hairline-rule bg-[var(--surface-2)] p-2 text-center">
              <div className="mono-label text-[9px] text-[var(--ink-dim)]">OUTPUT</div>
              <div className="mt-0.5 font-mono text-[11px] text-[var(--ink)]">Zero-Swap</div>
            </div>
          </div>
          <div className="mono-label text-[9px] text-[var(--ink-dim)]">
            24×7 REAL-TIME MEMORY COMPRESSION
          </div>
        </div>
      );

    case "SSDGuardian":
      return (
        <div className="relative h-40 w-full rounded-lg border hairline-rule bg-[var(--bg)]/85 p-4 flex flex-col justify-between overflow-hidden">
          <div className="flex items-center justify-between mono-label text-[10px] text-[var(--ink-dim)]">
            <span>WINUI 3 // NVME0N1</span>
            <span className="text-[var(--accent)]">100% OFFLINE</span>
          </div>
          <div className="grid grid-cols-3 gap-2 my-auto">
            <div className="rounded border hairline-rule bg-[var(--surface-2)] p-2">
              <div className="mono-label text-[9px] text-[var(--ink-dim)]">HEALTH</div>
              <div className="mt-0.5 font-mono text-sm font-semibold text-[var(--ink)]">98%</div>
            </div>
            <div className="rounded border hairline-rule bg-[var(--surface-2)] p-2">
              <div className="mono-label text-[9px] text-[var(--ink-dim)]">TEMP</div>
              <div className="mt-0.5 font-mono text-sm font-semibold text-[var(--accent)]">38°C</div>
            </div>
            <div className="rounded border hairline-rule bg-[var(--surface-2)] p-2">
              <div className="mono-label text-[9px] text-[var(--ink-dim)]">ENGINE</div>
              <div className="mt-0.5 font-mono text-sm font-semibold text-[var(--ink)]">Rust</div>
            </div>
          </div>
          <div className="mono-label text-[9px] text-[var(--ink-dim)]">
            SMART TELEMETRY · WRITE ATTRIBUTION
          </div>
        </div>
      );

    case "lumos":
    default:
      return (
        <div className="relative h-40 w-full rounded-lg border hairline-rule bg-[var(--bg)]/85 p-4 flex flex-col justify-between overflow-hidden">
          <div className="flex items-center justify-between mono-label text-[10px] text-[var(--ink-dim)]">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[var(--accent)]" />
              <span>LUMOS // QUICK LOOK</span>
            </div>
            <span className="text-[#38BDF8]">SPACEBAR</span>
          </div>
          <div className="rounded-md border hairline-rule bg-[var(--surface-2)] p-3 flex items-center justify-between gap-3 my-auto">
            <div>
              <div className="font-mono text-xs text-[var(--ink)]">architecture_spec.pdf</div>
              <div className="mt-0.5 font-mono text-[10px] text-[var(--ink-dim)]">
                DirectComposition · Instant Preview
              </div>
            </div>
            <span className="px-2 py-1 rounded border border-[#38BDF8]/40 bg-[#38BDF8]/10 mono-label text-[9px] text-[#38BDF8]">
              PREVIEW
            </span>
          </div>
          <div className="mono-label text-[9px] text-[var(--ink-dim)]">
            NATIVE WINDOWS SHELL · MINIMAL FOOTPRINT
          </div>
        </div>
      );
  }
}
