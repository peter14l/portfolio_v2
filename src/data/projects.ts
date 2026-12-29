export type ProjectCategory =
  | "Silicon & Storage"
  | "Native & Systems"
  | "Agentic & Tooling";

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  summary: string;
  language: string;
  category: ProjectCategory;
  featured: boolean;
  accent: string;
  stack: string[];
  metrics: ProjectMetric[];
  githubUrl: string;
  liveUrl: string | null;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "aegis-one",
    index: "01",
    title: "aegis-one",
    subtitle: "Tiered Memory Controller IP",
    summary:
      "Production-grade synthesizable tiered memory controller IP in SystemVerilog bridging fast DRAM and high-capacity flash storage.",
    language: "SystemVerilog",
    category: "Silicon & Storage",
    featured: true,
    accent: "#D17A4B",
    stack: ["SystemVerilog", "RTL", "DRAM", "Flash Tiering"],
    metrics: [
      { label: "Flow", value: "Synthesizable RTL" },
      { label: "Tiers", value: "DRAM + Flash" },
    ],
    githubUrl: "https://github.com/peter14l/aegis-one",
    liveUrl: null,
  },
  {
    id: "hyper-ram",
    index: "02",
    title: "hyper-ram",
    subtitle: "Zero-Swap Compressed Memory IP",
    summary:
      "Hardware-accelerated compressed memory controller IP and 24×7 real-time zero-swap engine featuring a BDI parallel decompressor in <5ns.",
    language: "C++",
    category: "Silicon & Storage",
    featured: true,
    accent: "#38BDF8",
    stack: ["C++", "BDI", "Memory IP", "Zero-Swap"],
    metrics: [
      { label: "Decompress", value: "< 5ns BDI" },
      { label: "Runtime", value: "24×7 Zero-Swap" },
    ],
    githubUrl: "https://github.com/peter14l/hyper-ram",
    liveUrl: null,
  },
  {
    id: "SSDGuardian",
    index: "03",
    title: "SSDGuardian",
    subtitle: "Offline NVMe Longevity Platform",
    summary:
      "Windows-first SSD longevity platform combining a Rust monitoring engine (NVMe SMART, write attribution) with a 100% offline WinUI 3 app.",
    language: "Rust / WinUI 3",
    category: "Native & Systems",
    featured: true,
    accent: "#D17A4B",
    stack: ["Rust", "NVMe SMART", "WinUI 3", "Offline"],
    metrics: [
      { label: "Engine", value: "Rust + NVMe SMART" },
      { label: "Privacy", value: "100% Offline" },
    ],
    githubUrl: "https://github.com/peter14l/SSDGuardian",
    liveUrl: null,
  },
  {
    id: "lumos",
    index: "04",
    title: "lumos",
    subtitle: "Native Quick Look for Windows",
    summary:
      "Blazing fast, native Quick Look utility for Windows. Preview files instantaneously by pressing Spacebar with minimal memory overhead.",
    language: "C#",
    category: "Native & Systems",
    featured: true,
    accent: "#38BDF8",
    stack: ["C#", "WinUI 3", "Native Shell", "DirectComposition"],
    metrics: [
      { label: "UI Stack", value: "WinUI 3 + DirectComp" },
      { label: "Trigger", value: "Instant Spacebar" },
    ],
    githubUrl: "https://github.com/peter14l/lumos",
    liveUrl: null,
  },
  {
    id: "zftl",
    index: "05",
    title: "zftl",
    subtitle: "Compressed Flash Translation Layer",
    summary:
      "In-line compressed Flash Translation Layer (zFTL) architecture engineered for high-density QLC SSDs to cut write amplification.",
    language: "C++",
    category: "Silicon & Storage",
    featured: false,
    accent: "#D17A4B",
    stack: ["C++", "QLC NAND", "FTL", "Compression"],
    metrics: [
      { label: "Target", value: "QLC SSD" },
      { label: "Pipeline", value: "In-line Compression" },
    ],
    githubUrl: "https://github.com/peter14l/zftl",
    liveUrl: null,
  },
  {
    id: "ftj-ssd-sim",
    index: "06",
    title: "ftj-ssd-sim",
    subtitle: "High-Durability SSD Simulator",
    summary:
      "SSD controller simulator designed to prevent drive wear-out and extend flash lifetime under demanding database and AI workloads.",
    language: "C++",
    category: "Silicon & Storage",
    featured: false,
    accent: "#38BDF8",
    stack: ["C++", "Wear-Leveling", "SSD", "Storage Durability"],
    metrics: [
      { label: "Focus", value: "Flash Lifespan" },
      { label: "Workload", value: "DB / AI" },
    ],
    githubUrl: "https://github.com/peter14l/ftj-ssd-sim",
    liveUrl: null,
  },
  {
    id: "nowpulse",
    index: "07",
    title: "nowpulse",
    subtitle: "One UI 8 Now Bar Live Activity",
    summary:
      "Native Android One UI 8 / Android 16 Now Bar live activity application built with Kotlin and Jetpack Compose.",
    language: "Kotlin",
    category: "Native & Systems",
    featured: false,
    accent: "#D17A4B",
    stack: ["Kotlin", "Jetpack Compose", "Android 16", "One UI 8"],
    metrics: [
      { label: "Platform", value: "Android 16" },
      { label: "Surface", value: "Now Bar Live" },
    ],
    githubUrl: "https://github.com/peter14l/nowpulse",
    liveUrl: null,
  },
  {
    id: "kotlin-agent-orchestrator",
    index: "08",
    title: "kotlin-agent-orchestrator",
    subtitle: "Multi-Agent MCP Server for Kotlin",
    summary:
      "High-performance Multi-Agent MCP Server and Skill for building Kotlin, Jetpack Compose, KMP, and Ktor applications.",
    language: "TypeScript",
    category: "Agentic & Tooling",
    featured: false,
    accent: "#D17A4B",
    stack: ["TypeScript", "MCP", "Kotlin", "Jetpack Compose", "Ktor"],
    metrics: [
      { label: "Protocol", value: "MCP Server" },
      { label: "Ecosystem", value: "KMP / Compose" },
    ],
    githubUrl: "https://github.com/peter14l/kotlin-agent-orchestrator",
    liveUrl: null,
  },
  {
    id: "flutter-agent-orchestrator",
    index: "09",
    title: "flutter-agent-orchestrator",
    subtitle: "Multi-Agent MCP Server for Flutter",
    summary:
      "High-performance Multi-Agent MCP Server and Skill for building Flutter & Dart apps with Clean Architecture and Riverpod/Bloc.",
    language: "TypeScript",
    category: "Agentic & Tooling",
    featured: false,
    accent: "#38BDF8",
    stack: ["TypeScript", "MCP", "Flutter", "Dart", "Riverpod"],
    metrics: [
      { label: "Protocol", value: "MCP Server" },
      { label: "Architecture", value: "Clean / Bloc" },
    ],
    githubUrl: "https://github.com/peter14l/flutter-agent-orchestrator",
    liveUrl: null,
  },
  {
    id: "firebase-google-signin-bootstrap",
    index: "10",
    title: "firebase-google-signin-bootstrap",
    subtitle: "Cross-Platform Auth Bootstrap",
    summary:
      "One-command Firebase + Google Sign-In bootstrap for Android, iOS, and Web with an interactive bash TUI, CLI, and GitHub Actions.",
    language: "Shell",
    category: "Agentic & Tooling",
    featured: false,
    accent: "#38BDF8",
    stack: ["Bash", "TUI", "Firebase", "OAuth", "GitHub Actions"],
    metrics: [
      { label: "Targets", value: "iOS / Android / Web" },
      { label: "Interface", value: "CLI + TUI" },
    ],
    githubUrl: "https://github.com/peter14l/firebase-google-signin-bootstrap",
    liveUrl: "https://peter14l.github.io/firebase-google-signin-bootstrap/",
  },
];
