"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { ShieldHalf, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/#opportunities", label: "Opportunities" },
  { href: "/roadmap", label: "Roadmap" },
  { href: "/arsenal", label: "Arsenal" },
  { href: "/graph", label: "Graph" },
  { href: "/interview-prep", label: "Prep" },
];

export default function SiteChrome({ children }: { children: ReactNode }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    // Deliberate: close the mobile overlay on route change.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          scrolled ? "glass-panel border-b border-hairline" : "bg-transparent",
        )}
      >
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
          <Link href="/" className="flex items-center gap-2 font-display text-sm sm:text-base font-bold uppercase tracking-widest text-text-primary">
            <ShieldHalf className="h-5 w-5 text-signal" />
            <span>
              PROTO<span className="text-signal text-glow-green">COL</span>
            </span>
          </Link>

          <div className="hidden items-center gap-8 sm:flex">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-mono text-xs uppercase tracking-widest text-text-secondary transition-colors hover:text-signal"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <button
            className="sm:hidden text-text-primary cursor-pointer"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </nav>

        {open && (
          <div className="glass-panel border-t border-hairline px-5 py-4 sm:hidden">
            <div className="flex flex-col gap-4">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="font-mono text-sm uppercase tracking-widest text-text-secondary hover:text-signal"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t border-hairline bg-surface/60 px-5 py-10 sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 text-center">
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-text-dim">
            Field manual · researched, not slop
          </p>
          <p className="max-w-xl text-xs text-text-dim">
            Test only within published program scope. Unauthorized testing is not
            &ldquo;learning fast&rdquo; &mdash; it&apos;s a permanent ban and potential legal exposure.
          </p>
        </div>
      </footer>
    </>
  );
}
