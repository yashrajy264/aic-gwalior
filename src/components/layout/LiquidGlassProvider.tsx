"use client";

import React, { useEffect } from "react";

/**
 * LiquidGlassProvider
 * ─────────────────────────────────────────────────────────────
 * Provides:
 *  1. Specular sheen tracking (--mouse-x / --mouse-y CSS vars)
 *  2. Ambient page cursor glow (--cursor-x / --cursor-y CSS vars)
 *  3. Clean SVG filter defs (feSpecularLighting only — no
 *     feDisplacementMap to avoid the chromatic-aberration
 *     bleed artifacts that caused the orange border bug)
 */
export function LiquidGlassProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      // Track for specular-shine on the nearest glass container
      const container = (e.target as HTMLElement).closest(".specular-container");
      if (container) {
        const rect = container.getBoundingClientRect();
        (container as HTMLElement).style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
        (container as HTMLElement).style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
      }
      // Track for ambient page glow
      document.documentElement.style.setProperty("--cursor-x", `${e.clientX}px`);
      document.documentElement.style.setProperty("--cursor-y", `${e.clientY}px`);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <>
      {children}

      {/* ── SVG Filter Defs ─────────────────────────────────────
          Only glass-specular is used — a clean feSpecularLighting
          that adds a subtle physical sheen to glass surfaces.
          No feDisplacementMap here (that caused the orange border
          artifact from overflow-bleed). */}
      <svg
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
        style={{ position: "absolute", width: 0, height: 0, overflow: "hidden" }}
      >
        <defs>
          <filter id="glass-specular" x="0" y="0" width="100%" height="100%">
            <feGaussianBlur in="SourceAlpha" stdDeviation="4" result="blur" />
            <feSpecularLighting
              in="blur"
              surfaceScale="3"
              specularConstant="1.0"
              specularExponent="32"
              result="specular"
            >
              <fePointLight x="50%" y="-20%" z="180" />
            </feSpecularLighting>
            <feComposite in="specular" in2="SourceAlpha" operator="in" result="clipped" />
            <feBlend in="SourceGraphic" in2="clipped" mode="screen" />
          </filter>
        </defs>
      </svg>
    </>
  );
}
