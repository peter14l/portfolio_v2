export interface CapabilityItem {
  code: string;
  domain: string;
  focus: string;
  stack: string[];
}

export interface ProfileConfig {
  name: string;
  handle: string;
  role: string;
  tagline: string;
  headline: string;
  positioning: string;
  education: {
    degree: string;
    institution: string;
    focus: string;
  };
  location: string;
  availability: string;
  email: string;
  socials: {
    label: string;
    href: string;
    handle: string;
  }[];
  about: {
    eyebrow: string;
    heading: string;
    paragraphs: string[];
    capabilities: CapabilityItem[];
  };
  principles: {
    eyebrow: string;
    heading: string;
    caption: string;
    items: {
      code: string;
      title: string;
      detail: string;
    }[];
  };
}

export const PROFILE: ProfileConfig = {
  name: "Shreyas Sengupta",
  handle: "peter14l",
  role: "Systems & Cross-Platform Developer",
  tagline: "Always in beta; never in production",
  headline: "Building deterministic systems from silicon to native UI.",
  positioning:
    "B.Tech ECE @ St. Xavier's Kolkata. I engineer low-latency software across synthesizable SystemVerilog RTL, Rust/C++ NVMe storage layers, and native Windows & Android interfaces.",
  education: {
    degree: "B.Tech in Electronics & Communication Engineering",
    institution: "St. Xavier's, Kolkata",
    focus: "Hardware-software co-design, memory controllers, and systems engineering",
  },
  location: "Kolkata, India",
  availability: "Open to Systems, Storage & Native Engineering roles",
  email: "peter_parker_2008@outlook.com",
  socials: [
    {
      label: "GitHub",
      href: "https://github.com/peter14l",
      handle: "@peter14l",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/shreyassengupta2501/",
      handle: "in/shreyassengupta2501",
    },
    {
      label: "Email",
      href: "mailto:peter_parker_2008@outlook.com",
      handle: "peter_parker_2008@outlook.com",
    },
  ],
  about: {
    eyebrow: "About & Capabilities",
    heading: "Built from the silicon up.",
    paragraphs: [
      "From synthesizable SystemVerilog memory controllers and QLC Flash Translation Layers (zFTL) to native Windows utilities and Rust NVMe telemetry engines.",
      "Every layer is engineered for deterministic latency, flash longevity, and zero-bloat execution.",
    ],
    capabilities: [
      {
        code: "01",
        domain: "Silicon & RTL",
        focus: "Tiered DRAM/Flash memory controllers and synthesizable hardware IP.",
        stack: ["SystemVerilog", "RTL", "BDI"],
      },
      {
        code: "02",
        domain: "Storage & Kernel",
        focus: "In-line compressed FTLs, wear-leveling simulators, and NVMe SMART engines.",
        stack: ["Rust", "C++20", "QLC NAND"],
      },
      {
        code: "03",
        domain: "Native Desktop & Mobile",
        focus: "Sub-frame Windows Shell tools, Android 16 live surfaces, and Flutter apps.",
        stack: ["C# / WinUI 3", "Kotlin", "Flutter"],
      },
      {
        code: "04",
        domain: "Agentic Tooling",
        focus: "Multi-agent MCP orchestrators and zero-friction CLI/TUI workflows.",
        stack: ["TypeScript", "MCP", "Next.js"],
      },
    ],
  },
  principles: {
    eyebrow: "Engineering Principles",
    heading: "Designed for determinism, not hype.",
    caption:
      "Three invariants that govern every system I ship across silicon, storage, and native UI.",
    items: [
      {
        code: "01",
        title: "Bounded Latency & Zero Bloat",
        detail:
          "Sub-5ns BDI decompression in hyper-ram, Spacebar-instant previews in lumos, and 100% offline NVMe telemetry in SSDGuardian.",
      },
      {
        code: "02",
        title: "Hardware-Aware Execution",
        detail:
          "Software that respects physical media: cutting QLC NAND write amplification in zFTL and bridging DRAM/Flash tiers in aegis-one.",
      },
      {
        code: "03",
        title: "Native Craft Meets Agentic Tooling",
        detail:
          "Pairing Rust and C++ cores with native WinUI 3 / Jetpack Compose surfaces and multi-agent MCP orchestrators.",
      },
    ],
  },
};
