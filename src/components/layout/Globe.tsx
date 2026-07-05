"use client";

import React, { useEffect, useRef, useState, useMemo } from "react";
import type { MotionValue } from "framer-motion";
import { useTheme } from "./ThemeContext";

/* ── Types ─────────────────────────────────────────────── */
interface Point3D { x: number; y: number; z: number }

/* ── Constants ─────────────────────────────────────────── */
const DEG = Math.PI / 180;
const TAU = Math.PI * 2;

/* ── Simplified Vector Continental Outlines (Polygons) ─── */
const EURASIA: [number, number][] = [
  [36, -9], [43, -9], [43, -3], [50, -1], [58, 5], [62, 5], [70, 20], [70, 30],
  [60, 30], [60, 22], [65, 40], [70, 60], [75, 80], [72, 110], [72, 140], [65, 170],
  [60, 160], [50, 140], [40, 125], [35, 120], [22, 115], [15, 108], [10, 105],
  [15, 96], [22, 90], [16, 82], [8.1, 77.5], [15, 73.5], [22, 69], [25, 67],
  [25, 60], [12, 45], [30, 34], [30, 35], [40, 45], [45, 35], [36, -9]
];

const AFRICA: [number, number][] = [
  [35, -5], [30, 10], [30, 32], [15, 40], [10, 43], [12, 51], [-5, 39], [-20, 35],
  [-34, 20], [-30, 15], [-10, 12], [5, 8], [5, -10], [15, -15], [32, -15], [35, -5]
];

const NORTH_AMERICA: [number, number][] = [
  [25, -97], [18, -94], [15, -90], [9, -83], [9, -79], [20, -75], [25, -80],
  [35, -75], [45, -60], [55, -55], [60, -65], [70, -70], [70, -100], [75, -120],
  [65, -165], [60, -165], [55, -130], [45, -125], [30, -115], [20, -105], [25, -97]
];

const SOUTH_AMERICA: [number, number][] = [
  [10, -75], [5, -55], [-5, -35], [-23, -42], [-45, -65], [-55, -70], [-40, -73],
  [-20, -70], [-5, -80], [0, -80], [10, -75]
];

const AUSTRALIA: [number, number][] = [
  [-22, 113], [-11, 130], [-11, 142], [-25, 153], [-38, 148], [-35, 117], [-22, 113]
];

const GREENLAND: [number, number][] = [
  [60, -45], [70, -25], [80, -10], [83, -30], [75, -70], [60, -45]
];

const INDIA_DETAILED: [number, number][] = [
  [8.1, 77.5], [10, 76], [13, 74.8], [15, 73.8], [19, 72.8], [21, 69.5], [23.5, 68],
  [25, 68], [27, 70], [31, 78.5], [34, 76.5], [35.5, 77], [34.5, 79], [30.5, 80.5],
  [28, 81.3], [27, 85], [27.5, 88.5], [22.5, 88.5], [22, 91.5], [26, 90], [28, 96],
  [26.5, 97], [23, 91.5], [22, 89], [19.5, 85], [16.5, 82.5], [13.5, 80.2],
  [10.2, 79.8], [9, 78.2], [8.1, 77.5]
];

function interpolatePolygon(path: [number, number][], maxDist = 2.5): [number, number][] {
  const result: [number, number][] = [];
  for (let i = 0; i < path.length; i++) {
    const p1 = path[i];
    const p2 = path[(i + 1) % path.length];
    result.push(p1);
    
    const dLat = p2[0] - p1[0];
    const dLng = p2[1] - p1[1];
    const dist = Math.sqrt(dLat * dLat + dLng * dLng);
    if (dist > maxDist) {
      const steps = Math.ceil(dist / maxDist);
      for (let s = 1; s < steps; s++) {
        const t = s / steps;
        result.push([p1[0] + dLat * t, p1[1] + dLng * t]);
      }
    }
  }
  return result;
}

/* ── Chapter Data ──────────────────────────────────────── */
const CHAPTERS = [
  { name: "Gwalior",       lat: 26.2183, lng: 78.1828, isHost: true },
  { name: "San Francisco", lat: 37.7749, lng: -122.42, isHost: false },
  { name: "London",        lat: 51.5074, lng: -0.1278, isHost: false },
  { name: "Berlin",        lat: 52.5200, lng: 13.4050, isHost: false },
  { name: "Tokyo",         lat: 35.6762, lng: 139.650, isHost: false },
  { name: "Bengaluru",     lat: 12.9716, lng: 77.5946, isHost: false },
  { name: "Singapore",     lat: 1.3521,  lng: 103.820, isHost: false },
  { name: "New York",      lat: 40.7128, lng: -74.006, isHost: false },
  { name: "Dubai",         lat: 25.2048, lng: 55.2708, isHost: false },
  { name: "Sydney",        lat: -33.869, lng: 151.209, isHost: false },
  { name: "São Paulo",     lat: -23.551, lng: -46.633, isHost: false },
  { name: "Toronto",       lat: 43.6532, lng: -79.383, isHost: false },
];

/* ── 3D Math ───────────────────────────────────────────── */
function latLngTo3D(lat: number, lng: number): Point3D {
  const phi = (90 - lat) * DEG;
  const theta = (lng + 180) * DEG;
  return {
    x: Math.sin(phi) * Math.sin(theta),
    y: Math.cos(phi),
    z: Math.sin(phi) * Math.cos(theta),
  };
}

function rotX(p: Point3D, a: number): Point3D {
  const c = Math.cos(a), s = Math.sin(a);
  return { x: p.x, y: p.y * c - p.z * s, z: p.y * s + p.z * c };
}

function rotY(p: Point3D, a: number): Point3D {
  const c = Math.cos(a), s = Math.sin(a);
  return { x: p.x * c - p.z * s, y: p.y, z: p.x * s + p.z * c };
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function easeIO(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function clamp(v: number, lo: number, hi: number): number {
  return Math.min(hi, Math.max(lo, v));
}

function lerpAngle(from: number, to: number, t: number): number {
  const a = ((from % TAU) + TAU) % TAU;
  const b = ((to % TAU) + TAU) % TAU;
  let diff = b - a;
  if (diff > Math.PI) diff -= TAU;
  if (diff < -Math.PI) diff += TAU;
  return a + diff * t;
}

/* ── Globe Component ───────────────────────────────────── */
interface GlobeProps {
  scrollProgress: MotionValue<number>;
}

export function Globe({ scrollProgress }: GlobeProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const { theme } = useTheme();
  const [dims, setDims] = useState({ w: 800, h: 600 });
  const autoAngle = useRef(0);
  const timeRef = useRef(0);

  // Aceternity style arc colors
  const arcColors = ["#06b6d4", "#3b82f6", "#6366f1"];

  /* Interpolate all continental outlines */
  const continentalPolygons = useMemo(() => {
    return [
      interpolatePolygon(EURASIA),
      interpolatePolygon(AFRICA),
      interpolatePolygon(NORTH_AMERICA),
      interpolatePolygon(SOUTH_AMERICA),
      interpolatePolygon(AUSTRALIA),
      interpolatePolygon(GREENLAND),
    ];
  }, []);

  const indiaPolygon = useMemo(() => {
    return interpolatePolygon(INDIA_DETAILED);
  }, []);

  /* Pre-compute chapter 3D vectors */
  const chapterVecs = useMemo(
    () => CHAPTERS.map((c) => ({ ...c, vec: latLngTo3D(c.lat, c.lng) })),
    []
  );

  /* Pre-compute arc points with random colors matching Aceternity config */
  const arcs = useMemo(() => {
    const gw = chapterVecs[0];
    return chapterVecs.slice(1).map((ch, idx) => {
      const pts: Point3D[] = [];
      const segs = 60;
      for (let i = 0; i <= segs; i++) {
        const t = i / segs;
        const x = gw.vec.x * (1 - t) + ch.vec.x * t;
        const y = gw.vec.y * (1 - t) + ch.vec.y * t;
        const z = gw.vec.z * (1 - t) + ch.vec.z * t;
        const len = Math.sqrt(x * x + y * y + z * z);
        const lift = 1 + 0.16 * Math.sin(Math.PI * t);
        pts.push({ x: (x / len) * lift, y: (y / len) * lift, z: (z / len) * lift });
      }
      return {
        points: pts,
        color: arcColors[idx % arcColors.length]
      };
    });
  }, [chapterVecs]);

  /* Generate Grid line data (Parallels & Meridians) */
  const gridLines = useMemo(() => {
    const lines: Point3D[][] = [];
    const step = 2.0;

    // Parallels (latitude lines) every 15 degrees
    for (let lat = -75; lat <= 75; lat += 15) {
      const pts: Point3D[] = [];
      for (let lng = -180; lng <= 180; lng += step) {
        pts.push(latLngTo3D(lat, lng));
      }
      lines.push(pts);
    }

    // Meridians (longitude lines) every 15 degrees
    for (let lng = -180; lng < 180; lng += 15) {
      const pts: Point3D[] = [];
      for (let lat = -80; lat <= 80; lat += step) {
        pts.push(latLngTo3D(lat, lng));
      }
      lines.push(pts);
    }

    return lines;
  }, []);

  /* Resize listener */
  useEffect(() => {
    const measure = () => {
      if (containerRef.current) {
        const w = containerRef.current.clientWidth;
        const h = containerRef.current.clientHeight;
        if (w > 0 && h > 0) setDims({ w, h });
      }
    };
    measure();
    window.addEventListener("resize", measure);
    const t = setTimeout(measure, 100);
    return () => {
      window.removeEventListener("resize", measure);
      clearTimeout(t);
    };
  }, []);

  /* ── Canvas Render Loop ────────────────────────────────── */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || dims.w < 2 || dims.h < 2) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1;
    canvas.width = dims.w * dpr;
    canvas.height = dims.h * dpr;

    let animId: number;

    const render = () => {
      const sp = clamp(scrollProgress.get() || 0, 0, 1);
      const { w, h } = dims;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      timeRef.current += 0.016;
      const time = timeRef.current;
      const isLight = theme === "light";

      /* ── Camera & Center Transition (Dome to Zoom) ────── */
      if (sp < 0.25) autoAngle.current += 0.0007;

      const baseR = Math.min(w, h) * 0.43;
      let scale: number;
      let aY: number;
      let aX: number;
      let cy: number;
      let showLabels = true;
      let showHL = false;

      const indiaAY = (78.2 + 180) * DEG;
      const gwAY = (78.18 + 180) * DEG;

      // When scroll is 0, the globe center is shifted down (h * 1.06) so it is a giant dome
      // As scroll proceeds, the center pans up to the middle (h / 2) and zooms in
      if (sp < 0.25) {
        cy = h * 1.06;
        scale = 1.6;
        aY = autoAngle.current;
        aX = 0.25;
      } else if (sp < 0.55) {
        const t = easeIO(clamp((sp - 0.25) / 0.3, 0, 1));
        cy = lerp(h * 1.06, h / 2, t);
        scale = lerp(1.6, 2.6, t);
        aY = lerpAngle(autoAngle.current, indiaAY, t);
        aX = lerp(0.25, 0.38, t);
      } else if (sp < 0.85) {
        const t = easeIO(clamp((sp - 0.55) / 0.3, 0, 1));
        cy = h / 2;
        scale = lerp(2.6, 5.0, t);
        aY = lerpAngle(indiaAY, gwAY, t);
        aX = lerp(0.38, 0.46, t);
        showHL = true;
        showLabels = t < 0.5;
      } else {
        cy = h / 2;
        scale = 5.0;
        aY = gwAY;
        aX = 0.46;
        showHL = true;
        showLabels = false;
      }

      const radius = baseR * scale;
      const cx = w / 2;

      // Projection mapping helper
      const project = (v: Point3D) => {
        let p = rotY(v, aY);
        p = rotX(p, aX);
        return { px: cx + p.x * radius, py: cy + p.y * radius, pz: p.z };
      };

      // Helper to draw projected unit-sphere curves
      const drawCurveOnSphere = (pts: Point3D[], strokeStyle: string, lineWidth = 1) => {
        ctx.beginPath();
        let penDown = false;
        for (const pt of pts) {
          const { px, py, pz } = project(pt);
          if (pz > 0) {
            if (!penDown) {
              ctx.moveTo(px, py);
              penDown = true;
            } else {
              ctx.lineTo(px, py);
            }
          } else {
            penDown = false;
          }
        }
        ctx.strokeStyle = strokeStyle;
        ctx.lineWidth = lineWidth;
        ctx.stroke();
      };

      // Helper to draw and fill projected unit-sphere polygons
      const drawPolygonOnSphere = (path: [number, number][], strokeStyle: string, fillStyle?: string, lineWidth = 1.2) => {
        ctx.beginPath();
        let penDown = false;
        const pts = path.map(pt => latLngTo3D(pt[0], pt[1]));

        for (const pt of pts) {
          const { px, py, pz } = project(pt);
          if (pz > 0) {
            if (!penDown) {
              ctx.moveTo(px, py);
              penDown = true;
            } else {
              ctx.lineTo(px, py);
            }
          } else {
            penDown = false;
          }
        }

        if (fillStyle) {
          ctx.fillStyle = fillStyle;
          ctx.fill();
        }
        ctx.strokeStyle = strokeStyle;
        ctx.lineWidth = lineWidth;
        ctx.stroke();
      };

      /* ── 1 · Atmosphere Glow (Emissive Ring) ─────────── */
      const glowR = radius * 1.08;
      const glow = ctx.createRadialGradient(cx, cy, radius * 0.95, cx, cy, glowR);
      glow.addColorStop(0, isLight ? "rgba(0,100,255,0.06)" : "rgba(56,189,248,0.08)");
      glow.addColorStop(1, "rgba(0,0,0,0)");
      ctx.beginPath();
      ctx.arc(cx, cy, glowR, 0, TAU);
      ctx.fillStyle = glow;
      ctx.fill();

      /* ── 2 · Emissive Globe Body (Aceternity Blue #062056) ── */
      ctx.beginPath();
      ctx.arc(cx, cy, radius - 0.6, 0, TAU);
      
      const sphereGrad = ctx.createRadialGradient(cx, cy - radius * 0.15, radius * 0.1, cx, cy, radius);
      if (isLight) {
        sphereGrad.addColorStop(0, "#ffffff");
        sphereGrad.addColorStop(0.5, "#e8f0ff");
        sphereGrad.addColorStop(1, "#d0e4ff");
      } else {
        sphereGrad.addColorStop(0, "#082563");
        sphereGrad.addColorStop(0.6, "#041235");
        sphereGrad.addColorStop(1, "#02071d");
      }
      ctx.fillStyle = sphereGrad;
      ctx.fill();

      // Soft silhouette ring
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, TAU);
      ctx.strokeStyle = isLight ? "rgba(0,100,255,0.18)" : "rgba(56,189,248,0.16)";
      ctx.lineWidth = 1;
      ctx.stroke();

      /* ── 3 · Geometric wireframe grid lines ──────────── */
      const gridClr = isLight ? "rgba(0,80,255,0.07)" : "rgba(56,189,248,0.07)";
      gridLines.forEach(line => {
        drawCurveOnSphere(line, gridClr, 1);
      });

      /* ── 4 · Geometric continent outlines ────────────── */
      const continentStroke = isLight ? "rgba(0,80,255,0.38)" : "rgba(255,255,255,0.32)";
      const continentFill = isLight ? "rgba(0,80,255,0.02)" : "rgba(56,189,248,0.02)";

      continentalPolygons.forEach(polygon => {
        drawPolygonOnSphere(polygon, continentStroke, continentFill, 1.3);
      });

      /* ── 5 · Detailed India outline ─────────────────── */
      if (sp > 0.3) {
        const indiaAlpha = clamp((sp - 0.3) / 0.15, 0, 1);
        const indiaStroke = `rgba(255,107,0,${(indiaAlpha * 0.75).toFixed(3)})`;
        const indiaFill = `rgba(255,107,0,${(indiaAlpha * 0.08).toFixed(3)})`;
        drawPolygonOnSphere(indiaPolygon, indiaStroke, indiaFill, 1.8);
      }

      /* ── 6 · Connection arcs + traveling particles ──── */
      const arcAlpha = scale < 2 ? 1 : Math.max(0, 1 - (scale - 2) / 2.5);
      if (arcAlpha > 0.01) {
        ctx.save();
        ctx.globalAlpha = arcAlpha;

        arcs.forEach((arc, ai) => {
          // Draw arc curve
          ctx.beginPath();
          let penDown = false;
          for (const pt of arc.points) {
            const { px, py, pz } = project(pt);
            if (pz > 0.04) {
              if (!penDown) {
                ctx.moveTo(px, py);
                penDown = true;
              } else {
                ctx.lineTo(px, py);
              }
            } else {
              penDown = false;
            }
          }
          ctx.strokeStyle = arc.color;
          ctx.lineWidth = 1.3;
          ctx.stroke();

          // Traveling light particle
          const pt_t = ((time * 0.35 + ai * 0.08) % 1);
          const pidx = Math.floor(pt_t * (arc.points.length - 1));
          const pp = project(arc.points[pidx]);
          if (pp.pz > 0.04) {
            ctx.beginPath();
            ctx.arc(pp.px, pp.py, 2.5, 0, TAU);
            ctx.fillStyle = arc.color;
            ctx.shadowBlur = 10;
            ctx.shadowColor = arc.color;
            ctx.fill();
            ctx.shadowBlur = 0;
          }
        });

        ctx.restore();
      }

      /* ── 7 · Chapter pins + labels ──────────────────── */
      const labelScale = scale < 2 ? 1 : Math.max(0, 1 - (scale - 2) / 2.5);

      chapterVecs.forEach((ch) => {
        const { px, py, pz } = project(ch.vec);
        if (pz < 0.12) return;

        ctx.save();
        ctx.globalAlpha = clamp(pz * 1.6, 0, 1);

        const isGw = ch.isHost;
        const pinClr = isGw ? "#ff6b00" : isLight ? "#0050dd" : "#38bdf8";
        const glowClr = isGw ? "rgba(255,107,0,0.38)" : "rgba(56,189,248,0.25)";

        // Pulsing pin halo
        const pr = (isGw ? 9 : 5) + Math.sin(time * 2.2 + ch.lat * 0.1) * 2.5;
        ctx.beginPath();
        ctx.arc(px, py, pr, 0, TAU);
        ctx.fillStyle = glowClr;
        ctx.fill();

        // Pin core
        ctx.beginPath();
        ctx.arc(px, py, isGw ? 5.5 : 3.2, 0, TAU);
        ctx.fillStyle = pinClr;
        ctx.shadowBlur = isGw ? 15 : 8;
        ctx.shadowColor = pinClr;
        ctx.fill();
        ctx.shadowBlur = 0;

        // City labels
        if (showLabels && labelScale > 0.05) {
          ctx.globalAlpha = clamp(pz * 1.6, 0, 1) * labelScale;
          ctx.font = isGw
            ? "bold 13px Inter, system-ui, sans-serif"
            : "11px Inter, system-ui, sans-serif";
          ctx.textAlign = "left";
          ctx.textBaseline = "middle";

          // Sharp shadow backdrop for readability
          const shadowClr = isLight ? "rgba(255,255,255,0.92)" : "rgba(0,0,0,0.85)";
          ctx.shadowBlur = 5;
          ctx.shadowColor = shadowClr;
          ctx.fillStyle = isLight
            ? (isGw ? "#cc4400" : "#003399")
            : (isGw ? "#ff9944" : "#99ccff");
          ctx.fillText(ch.name, px + (isGw ? 12 : 8), py + 0.5);
          ctx.shadowBlur = 0;
        }

        ctx.restore();
      });

      /* ── 8 · Gwalior zoom highlight ─────────────────── */
      if (showHL) {
        const gwProj = project(chapterVecs[0].vec);
        if (gwProj.pz > 0.08) {
          ctx.save();
          const hlAlpha = clamp((sp - 0.55) / 0.12, 0, 1) * 0.8;
          ctx.globalAlpha = hlAlpha;

          // Dashed border ring around the city
          const hlR = 28 + Math.sin(time * 1.8) * 4;
          ctx.beginPath();
          ctx.arc(gwProj.px, gwProj.py, hlR, 0, TAU);
          ctx.strokeStyle = "#ff6b00";
          ctx.lineWidth = 2;
          ctx.setLineDash([6, 4]);
          ctx.shadowBlur = 12;
          ctx.shadowColor = "rgba(255,107,0,0.5)";
          ctx.stroke();
          ctx.setLineDash([]);

          // Expanding pulse waves
          const pulse = (time * 0.5) % 1;
          ctx.beginPath();
          ctx.arc(gwProj.px, gwProj.py, hlR + pulse * 35, 0, TAU);
          ctx.strokeStyle = `rgba(255,107,0,${(0.45 * (1 - pulse)).toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.shadowBlur = 0;
          ctx.stroke();

          // Callout labels
          if (sp > 0.65) {
            ctx.globalAlpha = clamp((sp - 0.65) / 0.1, 0, 1) * 0.95;
            ctx.font = "bold 16px Inter, system-ui, sans-serif";
            ctx.textAlign = "center";
            ctx.shadowBlur = 6;
            ctx.shadowColor = isLight ? "rgba(255,255,255,0.95)" : "rgba(0,0,0,0.9)";
            ctx.fillStyle = "#ff6b00";
            ctx.fillText("Gwalior, India", gwProj.px, gwProj.py - hlR - 14);
            ctx.shadowBlur = 0;

            ctx.font = "10px Inter, system-ui, sans-serif";
            ctx.fillStyle = isLight ? "#555" : "#bbb";
            ctx.fillText("AIC Chapter HQ", gwProj.px, gwProj.py - hlR + 2);
          }

          ctx.restore();
        }
      }

      animId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animId);
  }, [dims, theme, scrollProgress, continentalPolygons, indiaPolygon, chapterVecs, arcs, gridLines]);

  return (
    <div ref={containerRef} className="absolute inset-0">
      <canvas
        ref={canvasRef}
        className="block w-full h-full"
      />
    </div>
  );
}

export default Globe;
