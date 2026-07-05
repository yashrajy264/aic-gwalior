"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight, Sun, Moon } from "lucide-react";
import { useTheme } from "@/components/layout/ThemeContext";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => setIsScrolled(window.scrollY > 12);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home",    href: "/" },
    { name: "Events",  href: "/events" },
    { name: "Learn",   href: "/learn" },
    { name: "Gallery", href: "/gallery" },
    { name: "About",   href: "/about" },
  ];

  const isLight = mounted && theme === "light";

  const pillStyle = isLight
    ? {
        background: isScrolled
          ? "rgba(252, 252, 254, 0.94)"
          : "rgba(252, 252, 254, 0.55)",
        backdropFilter: isScrolled
          ? "blur(48px) saturate(220%) brightness(1.04)"
          : "blur(20px) saturate(180%)",
        WebkitBackdropFilter: isScrolled
          ? "blur(48px) saturate(220%) brightness(1.04)"
          : "blur(20px) saturate(180%)",
        border: isScrolled
          ? "1px solid rgba(0, 0, 0, 0.12)"
          : "1px solid rgba(0, 0, 0, 0.07)",
        boxShadow: isScrolled
          ? "inset 0 1px 0 rgba(255,255,255,1), 0 2px 8px rgba(0,0,0,0.08), 0 12px 32px rgba(0,0,0,0.08)"
          : "inset 0 1px 0 rgba(255,255,255,0.7), 0 4px 16px rgba(0,0,0,0.05)",
      }
    : {
        background: isScrolled
          ? "rgba(9, 9, 11, 0.88)"
          : "rgba(9, 9, 11, 0.20)",
        backdropFilter: isScrolled
          ? "blur(48px) saturate(220%) brightness(1.08)"
          : "blur(18px) saturate(160%)",
        WebkitBackdropFilter: isScrolled
          ? "blur(48px) saturate(220%) brightness(1.08)"
          : "blur(18px) saturate(160%)",
        border: isScrolled
          ? "1px solid rgba(255, 255, 255, 0.13)"
          : "1px solid rgba(255, 255, 255, 0.06)",
        boxShadow: isScrolled
          ? "inset 0 1px 0 rgba(255,255,255,0.18), inset 0 -1px 0 rgba(0,0,0,0.50), 0 12px 40px rgba(0,0,0,0.55)"
          : "inset 0 1px 0 rgba(255,255,255,0.06), 0 4px 20px rgba(0,0,0,0.22)",
      };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 py-3.5 px-4 md:px-8 pointer-events-none">
      <div
        className="mx-auto specular-container w-full max-w-5xl rounded-full py-2.5 px-5 md:px-7 pointer-events-auto transition-all duration-500"
        style={pillStyle}
      >
        <div className="specular-shine" />

        <div className="flex items-center justify-between w-full">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group relative z-10 shrink-0">
            {mounted ? (
              <img
                src={isLight ? "/logo-orange.svg" : "/logo-white.svg"}
                alt="AI Collective Gwalior"
                className="h-6 md:h-7 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
              />
            ) : (
              <div className="h-7 w-20 bg-transparent" />
            )}
            <div className="flex flex-col border-l border-foreground/10 pl-3">
              <span className="font-sans text-[9px] md:text-[10px] font-semibold tracking-[0.12em] text-foreground">
                AI COLLECTIVE
              </span>
              <span className="font-mono text-[7px] md:text-[8px] tracking-[0.14em] text-accent-blue font-light">
                GWALIOR
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => {
              const isActive = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`relative font-sans text-[11px] uppercase tracking-[0.10em] transition-colors duration-300 hover:text-foreground py-1 ${
                    isActive ? "text-foreground font-semibold" : "text-muted"
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute -bottom-0.5 left-1/2 h-[2px] w-4 -translate-x-1/2 rounded-full bg-accent-orange" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={toggleTheme}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-foreground/10 bg-foreground/[0.04] text-foreground transition-all duration-300 hover:bg-foreground/[0.10] hover:border-foreground/20 cursor-pointer"
              aria-label="Toggle Theme"
            >
              {mounted && theme === "light" ? (
                <Moon className="h-3.5 w-3.5" strokeWidth={1.5} />
              ) : (
                <Sun className="h-3.5 w-3.5" strokeWidth={1.5} />
              )}
            </button>

            <Link
              href="/join"
              className="group flex items-center gap-1.5 rounded-full border border-foreground/10 bg-foreground/[0.04] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.10em] text-foreground transition-all duration-300 hover:border-accent-orange/50 hover:bg-foreground/[0.08] hover:text-accent-orange"
            >
              Join Chapter
              <ArrowUpRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.5} />
            </Link>
          </div>

          {/* Mobile Actions */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={toggleTheme}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-foreground/10 bg-foreground/[0.04] text-foreground cursor-pointer"
              aria-label="Toggle Theme"
            >
              {mounted && theme === "light" ? (
                <Moon className="h-3.5 w-3.5" strokeWidth={1.5} />
              ) : (
                <Sun className="h-3.5 w-3.5" strokeWidth={1.5} />
              )}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-foreground/10 bg-foreground/[0.04] text-foreground"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="h-3.5 w-3.5" strokeWidth={1.5} /> : <Menu className="h-3.5 w-3.5" strokeWidth={1.5} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-x-4 top-20 rounded-2xl border bg-background/96 p-6 backdrop-blur-2xl transition-all duration-400 md:hidden ${
          isOpen
            ? "translate-y-0 opacity-100 pointer-events-auto"
            : "-translate-y-3 pointer-events-none opacity-0"
        }`}
        style={{ borderColor: "var(--border)" }}
      >
        <div className="flex flex-col gap-5">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`font-sans text-sm uppercase tracking-widest transition-colors ${
                  isActive ? "text-accent-orange font-semibold" : "text-muted"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
          <div className="h-px bg-foreground/8" />
          <Link
            href="/join"
            onClick={() => setIsOpen(false)}
            className="flex items-center justify-center gap-2 rounded-xl bg-accent-orange py-3 text-center text-xs font-bold uppercase tracking-wider text-white"
          >
            Join Chapter
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
          </Link>
        </div>
      </div>
    </header>
  );
}
