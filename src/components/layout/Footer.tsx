"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { useTheme } from "@/components/layout/ThemeContext";

export function Footer() {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <footer className="border-t border-foreground/5 bg-background py-16 px-4 md:px-8 relative z-10">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          {/* Brand Column */}
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-3 group mb-4">
              {mounted ? (
                <img
                  src={theme === "light" ? "/logo-orange.svg" : "/logo-white.svg"}
                  alt="AI Collective Gwalior"
                  className="h-8 w-auto object-contain"
                />
              ) : (
                <div className="h-8 w-24 bg-transparent" />
              )}
              <div className="flex flex-col border-l border-foreground/10 pl-3">
                <span className="font-sans text-xs font-semibold tracking-wider text-foreground">
                  AI COLLECTIVE
                </span>
                <span className="font-mono text-[8px] tracking-widest text-accent-blue font-light">
                  GWALIOR
                </span>
              </div>
            </Link>
            <p className="max-w-sm font-sans text-xs leading-relaxed text-muted">
              Uniting AI pioneers, developers, and creators in central India. Building the human layer for the AI era in Tier-2 ecosystems.
            </p>
          </div>

          {/* Quick Links Column */}
          <div>
            <h4 className="font-sans text-xs font-semibold uppercase tracking-widest text-foreground mb-4">
              Chapter Navigation
            </h4>
            <ul className="flex flex-col gap-2">
              <li>
                <Link href="/" className="font-sans text-xs text-muted hover:text-foreground transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/events" className="font-sans text-xs text-muted hover:text-foreground transition-colors">
                  Events
                </Link>
              </li>
              <li>
                <Link href="/about" className="font-sans text-xs text-muted hover:text-foreground transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/join" className="font-sans text-xs text-muted hover:text-foreground transition-colors">
                  Join Chapter
                </Link>
              </li>
            </ul>
          </div>

          {/* Global Network Column */}
          <div>
            <h4 className="font-sans text-xs font-semibold uppercase tracking-widest text-foreground mb-4">
              Connect Globally
            </h4>
            <ul className="flex flex-col gap-2">
              <li>
                <a
                  href="https://www.aicollective.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-1 font-sans text-xs text-muted hover:text-foreground transition-colors"
                >
                  Official Hub
                  <ArrowUpRight className="h-3 w-3 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.2} />
                </a>
              </li>
              <li>
                <a
                  href="https://lu.ma/aicollective"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-1 font-sans text-xs text-muted hover:text-foreground transition-colors"
                >
                  Luma Calendar
                  <ArrowUpRight className="h-3 w-3 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.2} />
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Social and Copyright bar */}
        <div className="mt-16 pt-8 border-t border-foreground/5 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <p className="font-mono text-[10px] text-muted tracking-wider">
            &copy; {new Date().getFullYear()} The AI Collective Gwalior Chapter. All Rights Reserved.
          </p>

          <div className="flex items-center gap-4">
            {/* Inline SVG Twitter */}
            <a
              href="https://x.com/AICollectiveCo"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-foreground/5 bg-foreground/[0.03] text-muted transition-colors hover:text-foreground hover:border-foreground/20"
              aria-label="Twitter"
            >
              <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" strokeWidth="1.2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
            </a>
            {/* Inline SVG LinkedIn */}
            <a
              href="https://linkedin.com/company/aicollective"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-foreground/5 bg-foreground/[0.03] text-muted transition-colors hover:text-foreground hover:border-foreground/20"
              aria-label="LinkedIn"
            >
              <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" strokeWidth="1.2" fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
            </a>
            {/* Inline SVG Instagram */}
            <a
              href="https://instagram.com/aicollective"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-foreground/5 bg-foreground/[0.03] text-muted transition-colors hover:text-foreground hover:border-foreground/20"
              aria-label="Instagram"
            >
              <svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" strokeWidth="1.2" fill="none" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
            </a>
          </div>
        </div>

        {/* Localized Gwalior chapter note */}
        <div className="mt-6 flex items-center gap-2 text-[10px] text-muted/60 font-sans">
          <ShieldCheck className="h-3.5 w-3.5 text-accent-blue" strokeWidth={1.2} />
          <span>Recognized regional chapter representing the Gwalior innovation ecosystem.</span>
        </div>
      </div>
    </footer>
  );
}
