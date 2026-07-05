"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { 
  Share2, Bookmark, Check
} from "lucide-react";
import {
  IconlyChevronLeft, IconlyClock, IconlyCalendar,
  IconlyBrain, IconlyCode, IconlyLightbulb, IconlyZap, IconlyUsers, IconlyRefreshCw
} from "@/components/layout/Iconly";
import { GlassCard } from "@/components/layout/GlassCard";
import { fetchArticleBySlug } from "@/lib/db";
import { Article } from "@/lib/types";

const IconMap: Record<string, React.ComponentType<{ className?: string; size?: number }>> = {
  Brain: IconlyBrain,
  Code2: IconlyCode,
  Lightbulb: IconlyLightbulb,
  Zap: IconlyZap,
  Users: IconlyUsers
};

const categoryLabels: Record<string, string> = {
  beginner: "pill-teal",
  intermediate: "pill-blue",
  advanced: "pill-orange",
  research: "pill-muted",
};

export default function ArticleDetail() {
  const params = useParams();
  const slug = params?.slug as string;
  const [article, setArticle] = useState<Article | null>(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    async function loadArticle() {
      if (!slug) return;
      try {
        const data = await fetchArticleBySlug(slug);
        setArticle(data);
      } catch (err) {
        console.error("Failed to load article detail", err);
      } finally {
        setLoading(false);
      }
    }
    loadArticle();
  }, [slug]);

  const handleShare = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const renderMarkdown = (content: string) => {
    if (!content) return null;
    const blocks = content.split(/\n\n+/);
    return blocks.map((block, idx) => {
      const trimmed = block.trim();
      if (trimmed.startsWith("## ")) {
        return (
          <h2 key={idx} className="text-xl font-semibold mt-8 mb-4 text-foreground">
            {trimmed.replace(/^##\s+/, "")}
          </h2>
        );
      }
      if (trimmed.startsWith("> ")) {
        return (
          <blockquote key={idx} className="border-l-2 border-[#ff6b00] pl-4 italic my-6 text-foreground font-light text-foreground/80">
            {trimmed.replace(/^>\s+/, "").replace(/^"(.*)"$/, "$1")}
          </blockquote>
        );
      }
      return (
        <p key={idx} className="mb-6 leading-relaxed text-muted whitespace-pre-line">
          {trimmed}
        </p>
      );
    });
  };

  if (loading) {
    return (
      <div className="relative w-full min-h-screen dot-grid flex flex-col items-center justify-center py-20 px-6">
        <IconlyRefreshCw className="h-6 w-6 text-accent-teal animate-spin mb-4" />
        <span className="text-[10px] font-mono uppercase tracking-widest text-muted">Retrieving Article...</span>
      </div>
    );
  }

  if (!article) {
    return (
      <div className="relative w-full min-h-screen dot-grid flex flex-col items-center justify-center py-20 px-6">
        <h1 className="text-2xl font-sans font-light text-foreground mb-4">Article Not Found</h1>
        <p className="text-sm text-muted mb-8">The learning resource you are looking for does not exist or has been moved.</p>
        <Link href="/learn" className="btn-primary btn-haptic">
          Back to Learn Hub
        </Link>
      </div>
    );
  }

  const IconComponent = IconMap[article.iconName] || IconlyBrain;

  return (
    <div className="relative w-full min-h-screen dot-grid">
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-[5%] -left-[10%] h-[500px] w-[500px] rounded-full bg-[#ff6b00]/5 blur-[130px]" />
        <div className="absolute bottom-[20%] right-[5%] h-[600px] w-[600px] rounded-full bg-[#1a6fff]/5 blur-[150px]" />
      </div>

      <div className="max-w-4xl mx-auto relative z-10 px-6 md:px-12 pt-28 md:pt-36 pb-24">
        {/* Navigation */}
        <Link href="/learn" className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-muted hover:text-foreground transition-colors mb-12">
          <IconlyChevronLeft className="h-4 w-4" />
          Back to Learn
        </Link>

        {/* Article Meta Header */}
        <div className="mb-10">
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <span className={`pill ${categoryLabels[article.category] || "pill-muted"}`}>
              {article.category}
            </span>
            <span className="font-mono text-xs text-muted flex items-center gap-1">
              <IconlyCalendar className="h-3.5 w-3.5" />
              {article.date}
            </span>
            <span className="font-mono text-xs text-muted flex items-center gap-1">
              <IconlyClock className="h-3.5 w-3.5" />
              {article.readTime} min read
            </span>
          </div>

          <h1 className="text-3xl md:text-5xl font-sans tracking-tight font-light mb-8 text-foreground leading-[1.1]">
            {article.title}
          </h1>

          {/* Author/Share bar */}
          <div className="flex items-center justify-between border-y border-foreground/[0.06] py-4">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-full bg-[#1a6fff]/10 flex items-center justify-center font-mono text-xs text-[#1a6fff] font-bold">
                AIC
              </div>
              <div>
                <p className="text-xs font-semibold text-foreground">AI Collective Gwalior</p>
                <p className="text-[10px] text-muted">Core Research & Build Team</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button 
                onClick={handleShare}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-foreground/10 hover:border-foreground/20 hover:bg-foreground/[0.04] transition-colors"
                title="Copy Link"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-accent-teal" strokeWidth={1.5} /> : <Share2 className="h-3.5 w-3.5 text-muted" strokeWidth={1.5} />}
              </button>
              <button 
                className="flex h-8 w-8 items-center justify-center rounded-full border border-foreground/10 hover:border-foreground/20 hover:bg-foreground/[0.04] transition-colors"
                title="Save Resource"
              >
                <Bookmark className="h-3.5 w-3.5 text-muted" strokeWidth={1.5} />
              </button>
            </div>
          </div>
        </div>

        {/* Featured Image Placeholder */}
        <GlassCard interactive={false} className="rounded-2xl aspect-[21/9] mb-12 flex items-center justify-center bg-gradient-to-br from-foreground/[0.03] to-foreground/[0.06]">
          <IconComponent className="h-16 w-16 text-muted/30" />
        </GlassCard>

        {/* Content body */}
        <div className="font-sans text-base leading-relaxed text-muted max-w-none">
          {renderMarkdown(article.content)}
        </div>

        {/* CTA Footer */}
        <div className="mt-16 border-t border-foreground/[0.06] pt-12">
          <GlassCard interactive={false} className="p-8 rounded-2xl">
            <h3 className="font-sans text-lg font-semibold text-foreground mb-2">Have questions about this article?</h3>
            <p className="font-sans text-sm text-muted mb-6">Join our next local chapter meetup or discuss it in our developer channels.</p>
            <Link href="/join" className="btn-primary btn-haptic">
              Join the Conversation
            </Link>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
