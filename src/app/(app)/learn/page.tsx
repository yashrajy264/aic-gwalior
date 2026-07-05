"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  BookOpen, Clock, Tag, ArrowUpRight, ChevronRight,
  Rss, Zap, Brain, Code2, Mic2, Users, Lightbulb, RefreshCw
} from "lucide-react";
import { GlassCard } from "@/components/layout/GlassCard";
import { fetchArticles, submitSubscriber } from "@/lib/db";
import { Article } from "@/lib/types";

type Category = "all" | "beginner" | "intermediate" | "advanced" | "research";

const IconMap: Record<string, React.ComponentType<{ className?: string; strokeWidth?: number }>> = {
  Brain,
  Mic2,
  Code2,
  Lightbulb,
  Zap,
  Users
};

const categories: { id: Category; label: string }[] = [
  { id: "all",          label: "All" },
  { id: "beginner",     label: "Beginner" },
  { id: "intermediate", label: "Intermediate" },
  { id: "advanced",     label: "Advanced" },
  { id: "research",     label: "Research" },
];

const categoryPill: Record<Exclude<Category, "all">, string> = {
  beginner:     "pill-teal",
  intermediate: "pill-blue",
  advanced:     "pill-orange",
  research:     "pill-muted",
};

function FadeIn({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function Learn() {
  const [articlesList, setArticlesList] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [active, setActive] = useState<Category>("all");
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    async function loadArticles() {
      try {
        const data = await fetchArticles();
        setArticlesList(data);
      } catch (err) {
        console.error("Failed to load articles", err);
      } finally {
        setLoading(false);
      }
    }
    loadArticles();
  }, []);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    try {
      await submitSubscriber(email);
      setSubscribed(true);
    } catch (err) {
      console.error(err);
    }
  };

  const featured = articlesList.find((a) => a.featured);
  const grid = articlesList.filter((a) => !a.featured && (active === "all" || a.category === active));

  return (
    <div className="relative w-full min-h-screen dot-grid">
      {/* Glows */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-[5%] -right-[10%] h-[600px] w-[600px] rounded-full bg-accent-blue/7 blur-[160px]" />
        <div className="absolute bottom-[10%] left-[5%]   h-[500px] w-[500px] rounded-full bg-accent-teal/5 blur-[140px]" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10 px-6 md:px-12 pt-28 md:pt-36 pb-24">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-14"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent-teal block mb-3">
            Knowledge Hub
          </span>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <h1 className="text-section font-sans font-light">
              Learn AI from{" "}
              <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-accent-blue to-accent-teal">
                Gwalior
              </span>
            </h1>
            <p className="font-sans text-sm text-muted max-w-xs leading-relaxed md:text-right">
              Tutorials, research deep-dives, and field notes from the chapter&apos;s builders and researchers.
            </p>
          </div>
        </motion.div>

        {loading ? (
          <div className="flex justify-center items-center py-32">
            <div className="flex flex-col items-center gap-3">
              <RefreshCw className="h-6 w-6 text-accent-teal animate-spin" />
              <span className="text-[10px] font-mono uppercase tracking-widest text-muted">Syncing Knowledge Base...</span>
            </div>
          </div>
        ) : (
          <>
            {/* Featured Article */}
            {featured && (
              <FadeIn className="mb-16">
                <Link href={`/learn/${featured.slug}`} className="group block">
                  <GlassCard className={`rounded-3xl overflow-hidden ${featured.accent}`}>
                    <div className="grid grid-cols-1 lg:grid-cols-12">
                      {/* Thumbnail */}
                      <div className="lg:col-span-5 relative min-h-[220px] lg:min-h-auto overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-br from-accent-orange/30 via-accent-blue/20 to-accent-teal/30" />
                        <div className="absolute inset-0 flex items-center justify-center">
                          {(() => {
                            const FeaturedIcon = IconMap[featured.iconName] || Brain;
                            return (
                              <FeaturedIcon
                                className="h-20 w-20 text-white/20"
                                strokeWidth={0.8}
                              />
                            );
                          })()}
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-background/20 lg:bg-gradient-to-l" />
                        <div className="absolute top-5 left-5">
                          <span className="pill pill-orange">Featured</span>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="lg:col-span-7 p-8 md:p-10 flex flex-col justify-center">
                        <div className="flex items-center gap-3 mb-4">
                          <span className={`pill ${categoryPill[featured.category]}`}>
                            {featured.category}
                          </span>
                          <span className="font-mono text-[9px] text-muted flex items-center gap-1">
                            <Clock className="h-3 w-3" strokeWidth={1.5} />
                            {featured.readTime} min read
                          </span>
                        </div>
                        <h2 className="text-card-title text-xl md:text-2xl font-sans font-semibold text-foreground mb-3 leading-snug">
                          {featured.title}
                        </h2>
                        <p className="font-sans text-sm text-muted leading-relaxed mb-6">
                          {featured.excerpt}
                        </p>
                        <div className="flex items-center gap-2 text-sm font-semibold text-accent-orange group-hover:gap-3 transition-all">
                          Read Article
                          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.5} />
                        </div>
                      </div>
                    </div>
                  </GlassCard>
                </Link>
              </FadeIn>
            )}

            {/* Category Filter */}
            <FadeIn className="flex flex-wrap gap-2 mb-10">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActive(cat.id)}
                  className={`rounded-full px-4 py-2 font-sans text-[11px] uppercase tracking-[0.09em] font-semibold border transition-all duration-300 cursor-pointer ${
                    active === cat.id
                      ? "bg-foreground text-background border-foreground"
                      : "border-foreground/10 bg-foreground/[0.04] text-muted hover:text-foreground hover:border-foreground/20"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </FadeIn>

            {/* Articles Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-24">
              {grid.map((article, idx) => {
                const Icon = IconMap[article.iconName] || Brain;
                return (
                  <FadeIn key={article.slug} delay={idx * 0.07}>
                    <Link href={`/learn/${article.slug}`} className="group block h-full">
                      <GlassCard className={`p-6 rounded-2xl h-full flex flex-col ${article.accent}`}>
                        {/* Thumbnail */}
                        <div className="article-thumbnail mb-5 rounded-xl">
                          <div className="w-full h-full bg-gradient-to-br from-foreground/[0.04] to-foreground/[0.08] flex items-center justify-center" style={{ minHeight: "120px" }}>
                            <Icon className="h-10 w-10 text-muted/40" strokeWidth={0.8} />
                          </div>
                        </div>

                        {/* Meta */}
                        <div className="flex items-center gap-2 mb-3">
                          <span className={`pill ${categoryPill[article.category]}`}>
                            {article.category}
                          </span>
                          <span className="font-mono text-[9px] text-muted flex items-center gap-1 ml-auto">
                            <Clock className="h-3 w-3" strokeWidth={1.5} />
                            {article.readTime}m
                          </span>
                        </div>

                        {/* Title + excerpt */}
                        <h3 className="text-card-title font-sans text-foreground mb-2.5 grow">
                          {article.title}
                        </h3>
                        <p className="font-sans text-xs text-muted leading-relaxed mb-4 line-clamp-2">
                          {article.excerpt}
                        </p>

                        {/* Tags + CTA */}
                        <div className="flex items-center justify-between mt-auto pt-4 border-t border-foreground/[0.06]">
                          <div className="flex gap-1.5 flex-wrap">
                            {article.tags.slice(0, 2).map((tag) => (
                              <span key={tag} className="pill pill-muted text-[9px]">
                                <Tag className="h-2 w-2" strokeWidth={1.5} />
                                {tag}
                              </span>
                            ))}
                          </div>
                          <ChevronRight className="h-4 w-4 text-muted transition-transform group-hover:translate-x-1" strokeWidth={1.5} />
                        </div>
                      </GlassCard>
                    </Link>
                  </FadeIn>
                );
              })}

              {grid.length === 0 && (
                <div className="col-span-3 flex flex-col items-center py-20 gap-3 border border-dashed border-foreground/10 rounded-2xl">
                  <BookOpen className="h-8 w-8 text-muted/40" strokeWidth={1} />
                  <p className="font-sans text-sm text-muted">No articles in this category yet.</p>
                </div>
              )}
            </div>
          </>
        )}

        {/* Newsletter */}
        <FadeIn>
          <GlassCard interactive={false} className="rounded-3xl overflow-hidden">
            <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-accent-teal via-accent-blue to-transparent" />
            <div className="relative z-10 px-8 md:px-12 py-12 flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="flex items-start gap-5">
                <div className="h-12 w-12 shrink-0 rounded-2xl bg-accent-teal/10 border border-accent-teal/20 flex items-center justify-center">
                  <Rss className="h-6 w-6 text-accent-teal" strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="font-sans text-lg font-semibold text-foreground mb-1.5">
                    AIC Gwalior Dispatch
                  </h3>
                  <p className="font-sans text-sm text-muted leading-relaxed max-w-sm">
                    Curated AI research, local chapter updates, and build logs — every Wednesday.
                  </p>
                </div>
              </div>

              {subscribed ? (
                <div className="shrink-0 flex items-center gap-2 text-accent-teal font-semibold text-sm">
                  <Zap className="h-4 w-4" strokeWidth={1.5} />
                  Subscribed! We&apos;ll see you Wednesday.
                </div>
              ) : (
                <form
                  onSubmit={handleSubscribe}
                  className="flex gap-2 w-full md:w-auto shrink-0"
                >
                  <input
                    type="email"
                    required
                    placeholder="you@email.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="glass-input flex-1 md:w-56"
                  />
                  <button type="submit" className="btn-haptic btn-primary whitespace-nowrap">
                    Subscribe
                  </button>
                </form>
              )}
            </div>
          </GlassCard>
        </FadeIn>
      </div>
    </div>
  );
}
