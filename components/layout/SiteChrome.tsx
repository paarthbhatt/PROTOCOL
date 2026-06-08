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
