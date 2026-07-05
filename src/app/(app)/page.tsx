"use client";

import React, { useRef, useEffect, useState } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import {
  ArrowUpRight, ArrowRight, Sparkles, Layers, Users, Cpu,
  Radio, Award, BookOpen, Image as ImageIcon, ChevronRight
} from "lucide-react";
import { GlassCard } from "@/components/layout/GlassCard";

/* ── Animated counter on scroll ──────────────────────────────── */
function AnimatedNumber({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  useEffect(() => {
    if (!inView) return;
    const duration = 1600;
    const startTime = performance.now();
    const step = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, target]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

/* ── Fade-in on scroll wrapper ───────────────────────────────── */
function FadeIn({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function Home() {
  const pillars = [
    {
      icon: Cpu,
      title: "AI Research & Builds",
      desc: "Supporting builders creating localized AI models, agents, and pipelines tailored to Indian languages and industries.",
      accentClass: "card-accent-blue",
      iconColor: "text-accent-blue",
    },
    {
      icon: Users,
      title: "Immersive Networking",
      desc: "Connecting local talent with global founders, researchers, and venture funds through structured, high-signal gatherings.",
      accentClass: "card-accent-orange",
      iconColor: "text-accent-orange",
    },
    {
      icon: Layers,
      title: "AI Literacy & Dev-Ops",
      desc: "Bridging the educational gap by organizing hands-on workshops and masterclasses on advanced AI architectures.",
      accentClass: "card-accent-teal",
      iconColor: "text-accent-teal",
    },
  ];

  const stats = [
    { label: "Global Members", value: 250000, suffix: "+", color: "text-accent-orange" },
    { label: "Active Chapters", value: 100, suffix: "+", color: "text-foreground" },
    { label: "Founders Target", value: 1500, suffix: "+", color: "text-accent-blue" },
    { label: "Scheduled Events", value: 30, suffix: "+", color: "text-foreground" },
  ];

  return (
    <div className="relative w-full dot-grid selection:bg-accent-orange/25">

      {/* Background ambient blurs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-[15%] -left-[10%] h-[700px] w-[700px] rounded-full bg-accent-blue/8 blur-[160px]" />
        <div className="absolute top-[45%] -right-[8%]  h-[500px] w-[500px] rounded-full bg-accent-orange/5 blur-[140px]" />
        <div className="absolute bottom-[5%]  left-[15%] h-[500px] w-[500px] rounded-full bg-accent-teal/4 blur-[140px]" />
      </div>

      {/* ═══ HERO ════════════════════════════════════════════════ */}
      <section className="relative max-w-7xl mx-auto px-6 md:px-12 pt-28 pb-20 md:pt-36 md:pb-28 flex flex-col items-center text-center overflow-hidden">
        
        {/* Launch badge */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 inline-flex items-center gap-2 rounded-full border border-foreground/10 bg-foreground/[0.04] px-4 py-1.5 mb-10 specular-container liquid-glass"
        >
          <div className="specular-shine" />
          <Sparkles className="h-3 w-3 text-accent-orange" strokeWidth={1.5} />
          <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
            Gwalior Chapter · Launching 2026
          </span>
        </motion.div>

        {/* Hero headline */}
        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 text-hero font-sans max-w-4xl mb-7"
        >
          Building the{" "}
          <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-accent-orange via-orange-300 to-accent-blue">
            human layer
          </span>{" "}
          for the AI era in Gwalior
        </motion.h1>

        {/* Sub */}
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 font-sans text-base md:text-lg font-light text-muted max-w-xl mb-12 leading-relaxed"
        >
          Uniting 250K+ global pioneers across 100+ chapters.
          We are bringing the world&apos;s premier AI community to the heart of Central India.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 flex flex-col sm:flex-row gap-3 items-center"
        >
          <Link href="/join" className="btn-haptic btn-primary">
            Apply to Join Chapter
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" strokeWidth={1.5} />
          </Link>
          <Link href="/events" className="btn-haptic btn-ghost specular-container">
            <div className="specular-shine" />
            Explore Events
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
          </Link>
        </motion.div>
      </section>

      {/* ═══ STATS BOARD ══════════════════════════════════════════ */}
      <section className="max-w-5xl mx-auto px-6 md:px-12 mb-36">
        <FadeIn>
          <GlassCard interactive={false} className="rounded-3xl overflow-hidden">
            <div className="grid grid-cols-2 md:grid-cols-4">
              {stats.map((stat, i) => (
                <div
                  key={stat.label}
                  className={`flex flex-col items-center justify-center text-center p-8 ${
                    i > 0 ? "border-l border-foreground/[0.06]" : ""
                  } ${i >= 2 ? "border-t border-t-foreground/[0.06] md:border-t-0" : ""}`}
                >
                  <span className={`font-sans text-3xl md:text-4xl font-bold ${stat.color} tabular-nums`}>
                    <AnimatedNumber target={stat.value} suffix={stat.suffix} />
                  </span>
                  <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-muted mt-2">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </GlassCard>
        </FadeIn>
      </section>

      {/* ═══ PILLARS ═══════════════════════════════════════════════ */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 mb-36">
        <FadeIn className="flex flex-col items-center text-center mb-16">
          <div className="section-divider mb-6">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent-orange">
              Chapter Operations
            </span>
          </div>
          <h2 className="text-section font-sans font-light">
            Catalyzing Innovation in the{" "}
            <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-accent-blue to-accent-teal">
              Ecosystem
            </span>
          </h2>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <FadeIn key={idx} delay={idx * 0.1}>
                <GlassCard className={`group p-8 rounded-2xl h-full ${pillar.accentClass}`}>
                  <div className={`h-10 w-10 rounded-xl bg-foreground/[0.04] border border-foreground/[0.06] flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110`}>
                    <Icon className={`h-5 w-5 ${pillar.iconColor}`} strokeWidth={1.5} />
                  </div>
                  <h3 className="text-card-title font-sans mb-3 text-foreground">
                    {pillar.title}
                  </h3>
                  <p className="font-sans text-sm leading-relaxed text-muted">
                    {pillar.desc}
                  </p>
                </GlassCard>
              </FadeIn>
            );
          })}
        </div>
      </section>

      {/* ═══ GWALIOR HERITAGE SECTION ═════════════════════════════ */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 mb-36">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* Visual card */}
          <FadeIn className="lg:col-span-5 relative flex justify-center items-center">
            <GlassCard className="w-full max-w-md aspect-square rounded-3xl p-7 flex flex-col justify-between overflow-hidden">
              {/* Tile pattern */}
              <div className="absolute inset-0 opacity-10 pointer-events-none grid grid-cols-4 gap-2 p-4">
                {Array.from({ length: 16 }).map((_, i) => (
                  <div
                    key={i}
                    className="rounded border border-accent-blue/60 bg-accent-blue/20"
                    style={{
                      animation: `pulse 4s infinite ease-in-out alternate`,
                      animationDelay: `${i * 220}ms`,
                    }}
                  />
                ))}
              </div>

              {/* Waveform */}
              <div className="absolute inset-x-0 bottom-1/4 flex items-end justify-center gap-1 px-10 h-16 opacity-25">
                {[22, 55, 82, 38, 90, 28, 68, 44, 95, 58, 82, 30, 52, 24, 40].map((h, i) => (
                  <div
                    key={i}
                    className="w-1 rounded-full bg-gradient-to-t from-accent-blue to-accent-orange"
                    style={{
                      height: `${h}%`,
                      animation: `pulse 2.2s infinite ease-in-out alternate`,
                      animationDelay: `${i * 90}ms`,
                    }}
                  />
                ))}
              </div>

              <div className="flex justify-between items-start z-10">
                <span className="pill pill-orange">Fortress Heritage Digitization</span>
                <span className="font-mono text-[8px] text-muted">26.22°N 78.18°E</span>
              </div>

              <div className="z-10">
                <Award className="h-7 w-7 text-accent-blue mb-3" strokeWidth={1.5} />
                <h4 className="font-sans text-lg font-semibold tracking-tight text-foreground mb-1.5">
                  Gwalior Fort Ceramic Fusion
                </h4>
                <p className="font-sans text-xs text-muted leading-relaxed">
                  Synthesizing ancient symmetry with modern neural logic.
                </p>
              </div>
            </GlassCard>
          </FadeIn>

          {/* Text */}
          <FadeIn delay={0.15} className="lg:col-span-7 flex flex-col gap-5">
            <span className="pill pill-blue w-fit">Heritage &amp; Algorithm</span>
            <h2 className="text-section font-sans font-light leading-tight">
              Where{" "}
              <span className="font-semibold">Gwalior&apos;s Fort</span>{" "}
              meets modern volumetric neural graphics
            </h2>
            <p className="font-sans text-sm text-muted leading-relaxed max-w-lg">
              Gwalior Fort&apos;s historic stone architecture possesses complex geometric lattices and
              vibrant blue-glazed tiling. Today, we digitize these architectural assets
              using Neural Radiance Fields (NeRFs) and 3D Gaussian Splatting. The AI Collective
              Gwalior Chapter unites physical cultural heritage with spatial computer vision.
            </p>
            <div className="flex items-center gap-4 mt-2 p-4 rounded-xl border border-foreground/[0.06] bg-foreground/[0.02]">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-foreground/10 bg-foreground/[0.04]">
                <Radio className="h-4 w-4 text-accent-teal" strokeWidth={1.5} />
              </div>
              <div>
                <p className="font-sans text-xs font-semibold text-foreground">The 3D Digital Twin Initiative</p>
                <p className="font-mono text-[9px] text-muted mt-0.5">
                  Local builders digitizing heritage architecture using NeRFs and Gaussian Splatting.
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ═══ QUICK LINKS — LEARN + GALLERY ════════════════════════ */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 mb-36">
        <FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Learn card */}
            <Link href="/learn" className="group block">
              <GlassCard className="rounded-2xl p-8 h-full card-accent-orange flex flex-col justify-between min-h-[200px]">
                <div>
                  <div className="h-10 w-10 rounded-xl bg-accent-orange/10 border border-accent-orange/20 flex items-center justify-center mb-5">
                    <BookOpen className="h-5 w-5 text-accent-orange" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-card-title font-sans text-foreground mb-2">Learn Hub</h3>
                  <p className="font-sans text-sm text-muted leading-relaxed">
                    Curated articles, tutorials, and resources on AI — from beginner foundations to advanced research.
                  </p>
                </div>
                <div className="flex items-center gap-1.5 mt-6 text-xs font-semibold text-accent-orange">
                  Browse Content
                  <ChevronRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" strokeWidth={2} />
                </div>
              </GlassCard>
            </Link>

            {/* Gallery card */}
            <Link href="/gallery" className="group block">
              <GlassCard className="rounded-2xl p-8 h-full card-accent-teal flex flex-col justify-between min-h-[200px]">
                <div>
                  <div className="h-10 w-10 rounded-xl bg-accent-teal/10 border border-accent-teal/20 flex items-center justify-center mb-5">
                    <ImageIcon className="h-5 w-5 text-accent-teal" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-card-title font-sans text-foreground mb-2">Community Gallery</h3>
                  <p className="font-sans text-sm text-muted leading-relaxed">
                    Visual record of events, projects, and the people building Gwalior&apos;s AI future.
                  </p>
                </div>
                <div className="flex items-center gap-1.5 mt-6 text-xs font-semibold text-accent-teal">
                  View Gallery
                  <ChevronRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" strokeWidth={2} />
                </div>
              </GlassCard>
            </Link>
          </div>
        </FadeIn>
      </section>

      {/* ═══ CTA BANNER ════════════════════════════════════════════ */}
      <section className="max-w-5xl mx-auto px-6 md:px-12 pb-36">
        <FadeIn>
          <GlassCard
            interactive={false}
            className="relative rounded-3xl overflow-hidden text-center"
          >
            {/* Top accent stripe */}
            <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-accent-orange via-accent-blue to-accent-teal" />

            {/* Subtle background tint */}
            <div className="absolute inset-0 bg-gradient-to-br from-accent-blue/[0.04] via-transparent to-accent-orange/[0.04] pointer-events-none" />

            <div className="relative z-10 px-10 py-16 md:py-20">
              <span className="pill pill-muted mb-6 inline-flex">
                <Sparkles className="h-2.5 w-2.5" strokeWidth={1.5} />
                Founding Member Applications Open
              </span>

              <h3 className="text-section font-sans font-light mb-5">
                Shape the{" "}
                <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-accent-orange to-accent-teal">
                  AI frontier
                </span>{" "}
                from Gwalior
              </h3>

              <p className="font-sans text-sm md:text-base text-muted max-w-lg mx-auto mb-10 leading-relaxed">
                Apply to become a core builder, corporate sponsor, or community member.
                Connect with active tech minds and elevate the regional ecosystem.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
                <Link href="/join" className="btn-haptic btn-orange">
                  Apply to Join
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                </Link>
                <Link href="/about" className="btn-haptic btn-ghost">
                  Learn More
                </Link>
              </div>
            </div>
          </GlassCard>
        </FadeIn>
      </section>
    </div>
  );
}
