import type { Metadata, Viewport } from "next";
import { Orbitron, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import BootSequence from "@/components/boot/BootSequence";
import SiteChrome from "@/components/layout/SiteChrome";

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800", "900"],
  display: "swap",
});

const jbMono = JetBrains_Mono({
  variable: "--font-jbmono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "PROTOCOL // A Field Manual for Breaking In",
  description:
    "An interactive field manual on offensive security fundamentals — recon methodology, report craft, and a live-fire 30-day operating plan. Built for people who learn by seeing the system move.",
  keywords: [
    "bug bounty",
    "cybersecurity",
    "penetration testing",
    "security research",
    "vulnerability disclosure",
  ],
};

export const viewport: Viewport = {
  themeColor: "#05080a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${orbitron.variable} ${jbMono.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-void text-text-primary antialiased selection:bg-signal selection:text-void">
        <BootSequence />
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
