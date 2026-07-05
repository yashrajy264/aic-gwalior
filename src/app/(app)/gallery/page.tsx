"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Image as ImageIcon, X, Maximize2, Terminal } from "lucide-react";
import {
  IconlyCamera, IconlyMapPin, IconlyCalendar, IconlySparkles, IconlyUsers
} from "@/components/layout/Iconly";
import { GlassCard } from "@/components/layout/GlassCard";

interface GalleryItem {
  id: number;
  category: "events" | "projects" | "members" | "heritage";
  title: string;
  description: string;
  date: string;
  location: string;
  gradient: string;
  Icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  aspectRatio: "aspect-video" | "aspect-square" | "aspect-[3/4]";
}

const galleryItems: GalleryItem[] = [
  {
    id: 1,
    category: "events",
    title: "Gwalior Chapter Kickoff",
    description: "Our founding meetup bringing together developers, researchers, and designers to shape our local AI strategy.",
    date: "August 15, 2026",
    location: "IT Park Gwalior",
    gradient: "from-accent-orange/40 via-orange-500/20 to-transparent",
    Icon: IconlyUsers,
    aspectRatio: "aspect-video",
  },
  {
    id: 2,
    category: "heritage",
    title: "3D Gaussian Splatting Scan",
    description: "Neural graphics rendering capture of the Man Mandir Palace courtyard stone lattice.",
    date: "September 02, 2026",
    location: "Gwalior Fort",
    gradient: "from-accent-blue/40 via-indigo-600/20 to-transparent",
    Icon: IconlySparkles,
    aspectRatio: "aspect-square",
  },
  {
    id: 3,
    category: "projects",
    title: "Quantized Local LLM Build",
    description: "Prototyping translation models running on consumer hardware to operate inside low-connectivity environments.",
    date: "June 25, 2026",
    location: "AIC Lab",
    gradient: "from-accent-teal/40 via-teal-600/20 to-transparent",
    Icon: Terminal,
    aspectRatio: "aspect-[3/4]",
  },
  {
    id: 4,
    category: "members",
    title: "Founding Member Profiles",
    description: "Introducing the core engineering and design minds spearheading Gwalior's open-source projects.",
    date: "Ongoing 2026",
    location: "Central India Chapter",
    gradient: "from-foreground/10 via-foreground/5 to-transparent",
    Icon: IconlySparkles,
    aspectRatio: "aspect-square",
  },
  {
    id: 5,
    category: "events",
    title: "LocalizeHack Brainstorm",
    description: "Teams whiteboarding dialect voice assistants and logistical agent routers for tier-2 markets.",
    date: "June 10, 2026",
    location: "Technical Institute Campus",
    gradient: "from-accent-orange/30 via-accent-blue/10 to-transparent",
    Icon: IconlyUsers,
    aspectRatio: "aspect-[3/4]",
  },
  {
    id: 6,
    category: "heritage",
    title: "Gwalior Fort Ceramic Study",
    description: "Analyzing the geometric tile patterns at the Man Singh Palace for generative visual design assets.",
    date: "May 18, 2026",
    location: "Gwalior Fort",
    gradient: "from-accent-teal/30 via-accent-orange/20 to-transparent",
    Icon: IconlyCamera,
    aspectRatio: "aspect-video",
  },
];

type FilterType = "all" | "events" | "projects" | "members" | "heritage";

export default function Gallery() {
  const [filter, setFilter] = useState<FilterType>("all");
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);

  const filteredItems = galleryItems.filter(
    (item) => filter === "all" || item.category === filter
  );

  return (
    <div className="relative w-full min-h-screen dot-grid">
      {/* Background Glows */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-[10%] left-[10%] h-[500px] w-[500px] rounded-full bg-accent-blue/5 blur-[140px]" />
        <div className="absolute bottom-[10%] right-[10%] h-[500px] w-[500px] rounded-full bg-accent-orange/4 blur-[130px]" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10 px-6 md:px-12 pt-28 md:pt-36 pb-24">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-14"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent-orange block mb-3">
            Visual Record
          </span>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <h1 className="text-section font-sans font-light">
              Community in{" "}
              <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-accent-orange to-accent-blue">
                Motion
              </span>
            </h1>
            <p className="font-sans text-sm text-muted max-w-xs leading-relaxed md:text-right">
              A gallery documenting events, developer work, and the rich cultural landscape of Gwalior.
            </p>
          </div>
        </motion.div>

        {/* Filter Pills */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-wrap gap-2 mb-10"
        >
          {(["all", "events", "projects", "members", "heritage"] as FilterType[]).map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`rounded-full px-4 py-2 font-sans text-[11px] uppercase tracking-[0.09em] font-semibold border transition-all duration-300 cursor-pointer ${
                filter === cat
                  ? "bg-foreground text-background border-foreground"
                  : "border-foreground/10 bg-foreground/[0.04] text-muted hover:text-foreground hover:border-foreground/20"
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Masonry Grid */}
        <div className="masonry-grid w-full">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => {
              const Icon = item.Icon;
              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="masonry-item"
                >
                  <GlassCard
                    onClick={() => setActiveItem(item)}
                    className="p-4 rounded-2xl cursor-pointer group flex flex-col justify-between"
                  >
                    {/* Image / Graphic wrapper */}
                    <div className={`relative w-full ${item.aspectRatio} rounded-xl overflow-hidden mb-4 bg-gradient-to-br from-foreground/[0.02] to-foreground/[0.06] border border-foreground/[0.03]`}>
                      {/* Gradient preview */}
                      <div className={`absolute inset-0 bg-gradient-to-tr ${item.gradient} transition-transform duration-700 group-hover:scale-105`} />
                      
                      {/* Central Icon */}
                      <div className="absolute inset-0 flex items-center justify-center opacity-30 group-hover:opacity-50 transition-opacity duration-300">
                        <Icon className="h-12 w-12 text-muted" strokeWidth={1} />
                      </div>

                      {/* Corner Icon */}
                      <div className="absolute top-3 right-3 h-7 w-7 rounded-full bg-background/50 border border-foreground/10 flex items-center justify-center backdrop-blur opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <Maximize2 className="h-3 w-3 text-foreground" strokeWidth={1.5} />
                      </div>
                    </div>

                    {/* Metadata */}
                    <div>
                      <span className="font-mono text-[9px] uppercase tracking-wider text-accent-orange">
                        {item.category}
                      </span>
                      <h3 className="font-sans text-sm font-semibold tracking-tight text-foreground mt-1 mb-1.5 group-hover:text-accent-orange transition-colors">
                        {item.title}
                      </h3>
                      <p className="font-sans text-xs text-muted leading-relaxed line-clamp-2 mb-2">
                        {item.description}
                      </p>
                      
                      <div className="flex items-center gap-3 text-[10px] font-sans text-muted/80 border-t border-foreground/[0.04] pt-3 mt-3">
                        <span className="flex items-center gap-1">
                          <IconlyCalendar className="h-3 w-3 shrink-0" />
                          {item.date}
                        </span>
                        <span className="flex items-center gap-1 ml-auto">
                          <IconlyMapPin className="h-3 w-3 shrink-0" />
                          {item.location}
                        </span>
                      </div>
                    </div>
                  </GlassCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Empty state */}
        {filteredItems.length === 0 && (
          <div className="flex flex-col items-center justify-center py-24 gap-3 border border-dashed border-foreground/10 rounded-2xl">
            <ImageIcon className="h-8 w-8 text-muted/40" strokeWidth={1} />
            <p className="font-sans text-sm text-muted">No items in this category yet.</p>
          </div>
        )}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeItem && (
          <div className="lightbox-overlay" onClick={() => setActiveItem(null)}>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="relative max-w-4xl w-full bg-background border border-foreground/10 rounded-3xl overflow-hidden p-6 md:p-8"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setActiveItem(null)}
                className="absolute top-5 right-5 h-9 w-9 rounded-full bg-background/80 border border-foreground/10 flex items-center justify-center backdrop-blur hover:bg-foreground/5 cursor-pointer z-50 text-foreground"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                {/* Visual */}
                <div className="lg:col-span-7 aspect-video relative rounded-2xl overflow-hidden bg-gradient-to-br from-foreground/[0.02] to-foreground/[0.06] border border-foreground/[0.04]">
                  <div className={`absolute inset-0 bg-gradient-to-tr ${activeItem.gradient}`} />
                  <div className="absolute inset-0 flex items-center justify-center opacity-30">
                    {React.createElement(activeItem.Icon, { className: "h-24 w-24 text-muted", strokeWidth: 0.8 })}
                  </div>
                </div>

                {/* Details */}
                <div className="lg:col-span-5 flex flex-col gap-4">
                  <span className="pill pill-orange w-fit">{activeItem.category}</span>
                  <h2 className="text-xl md:text-2xl font-sans font-semibold tracking-tight text-foreground">
                    {activeItem.title}
                  </h2>
                  <p className="font-sans text-sm text-muted leading-relaxed">
                    {activeItem.description}
                  </p>

                  <div className="flex flex-col gap-2 mt-4 pt-4 border-t border-foreground/[0.06] text-xs font-sans text-muted">
                    <div className="flex items-center gap-2">
                      <IconlyCalendar className="h-4 w-4 text-accent-teal" />
                      <span>{activeItem.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <IconlyMapPin className="h-4 w-4 text-accent-teal" />
                      <span>{activeItem.location}</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
