import type { Metadata, Viewport } from "next";
import "@fontsource/newsreader/400.css";
import "@fontsource/newsreader/400-italic.css";
import "@fontsource/newsreader/500.css";
import "@fontsource/space-grotesk/400.css";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/space-grotesk/700.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shreyas Sengupta — Systems & Cross-Platform Developer",
  description:
    "B.Tech ECE @ St. Xavier's Kolkata. Scroll-triggered 3D portfolio showcasing Rust, C++, SystemVerilog, and Flutter systems.",
};

export const viewport: Viewport = {
  themeColor: "#0B0C0E",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <body className="bg-[var(--bg)] text-[var(--ink)] font-sans antialiased selection:bg-[var(--accent)]/30 selection:text-[var(--ink)] overflow-x-clip">
        {children}
      </body>
    </html>
  );
}
