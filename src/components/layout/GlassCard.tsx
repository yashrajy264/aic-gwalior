"use client";

import React, { useRef, useCallback, useEffect } from "react";

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  interactive?: boolean;
  tiltStrength?: number;
}

/**
 * GlassCard — Premium glass surface with spring-physics tilt
 * ──────────────────────────────────────────────────────────
 * Uses requestAnimationFrame + lerp for smooth spring-style
 * rotation. No SVG filter applied here (that caused the
 * orange bleed artifact). Styling via .glass-card in globals.css.
 */
export function GlassCard({
  children,
  className = "",
  interactive = true,
  tiltStrength = 7,
  ...props
}: GlassCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const current = useRef({ rx: 0, ry: 0, scale: 1 });
  const target  = useRef({ rx: 0, ry: 0, scale: 1 });

  const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

  const tick = useCallback(() => {
    if (!cardRef.current) return;
    const STIFF = 0.085;
    current.current.rx    = lerp(current.current.rx,    target.current.rx,    STIFF);
    current.current.ry    = lerp(current.current.ry,    target.current.ry,    STIFF);
    current.current.scale = lerp(current.current.scale, target.current.scale, STIFF);

    const { rx, ry, scale } = current.current;
    cardRef.current.style.transform =
      `perspective(1100px) rotateX(${rx}deg) rotateY(${ry}deg) scale3d(${scale},${scale},${scale})`;

    const settled =
      Math.abs(rx - target.current.rx) < 0.008 &&
      Math.abs(ry - target.current.ry) < 0.008 &&
      Math.abs(scale - target.current.scale) < 0.0008;

    rafRef.current = settled ? null : requestAnimationFrame(tick);
  }, []);

  const kick = useCallback(() => {
    if (rafRef.current === null) rafRef.current = requestAnimationFrame(tick);
  }, [tick]);

  useEffect(() => () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); }, []);

  const onMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!interactive || !cardRef.current) return;
    const r = cardRef.current.getBoundingClientRect();
    const x = e.clientX - r.left, y = e.clientY - r.top;
    cardRef.current.style.setProperty("--mouse-x", `${x}px`);
    cardRef.current.style.setProperty("--mouse-y", `${y}px`);
    target.current.rx    =  ((r.height / 2 - y) / (r.height / 2)) * tiltStrength;
    target.current.ry    =  ((x - r.width  / 2) / (r.width  / 2)) * tiltStrength;
    target.current.scale = 1.016;
    kick();
  };

  const onMouseLeave = () => {
    if (!interactive) return;
    target.current = { rx: 0, ry: 0, scale: 1 };
    kick();
  };

  const onMouseDown = () => { if (!interactive) return; target.current.scale = 0.974; kick(); };
  const onMouseUp   = () => {
    if (!interactive) return;
    target.current.scale = 1.012;
    kick();
    setTimeout(() => { target.current.scale = interactive ? 1.016 : 1; kick(); }, 160);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      onMouseDown={onMouseDown}
      onMouseUp={onMouseUp}
      className={`specular-container glass-card ${className}`}
      style={{ transformStyle: "preserve-3d", willChange: "transform" }}
      {...props}
    >
      <div className="specular-shine" aria-hidden="true" />
      <div style={{ position: "relative", zIndex: 1, width: "100%", height: "100%" }}>
        {children}
      </div>
    </div>
  );
}

export default GlassCard;
