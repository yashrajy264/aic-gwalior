"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Calendar, MapPin, Clock, ArrowUpRight, Search, Radio, Filter, RefreshCw } from "lucide-react";
import { GlassCard } from "@/components/layout/GlassCard";
import { fetchEvents } from "@/lib/db";
import { Event } from "@/lib/types";

const typeColors: Record<string, string> = {
  "Launch Event":  "pill-orange",
  "Masterclass":   "pill-blue",
  "Hackathon":     "pill-teal",
  "Seminar":       "pill-muted",
  "Introductory Seminar": "pill-muted",
  "Workshop":      "pill-teal",
};

export default function Events() {
  const [eventsList, setEventsList] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<"all" | "upcoming" | "past">("all");
  const [search, setSearch] = useState("");

  useEffect(() => {
    async function loadEvents() {
      try {
        const data = await fetchEvents();
        setEventsList(data);
      } catch (err) {
        console.error("Failed to load events", err);
      } finally {
        setLoading(false);
      }
    }
    loadEvents();
  }, []);

  const filtered = eventsList.filter((e) => {
    const matchFilter = filter === "all" || e.status === filter;
    const q = search.toLowerCase();
    const matchSearch =
      !q ||
      e.title.toLowerCase().includes(q) ||
      e.description.toLowerCase().includes(q) ||
      e.tags.some((t) => t.toLowerCase().includes(q));
    return matchFilter && matchSearch;
  });

  return (
    <div className="relative w-full min-h-screen dot-grid">
      {/* Glows */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-[8%]  right-[8%]  h-[500px] w-[500px] rounded-full bg-accent-orange/5 blur-[140px]" />
        <div className="absolute bottom-[20%] left-[5%]  h-[600px] w-[600px] rounded-full bg-accent-blue/8  blur-[160px]" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10 px-6 md:px-12 pt-28 md:pt-36 pb-24">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6"
        >
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent-orange block mb-3">
              Chapter Calendar
            </span>
            <h1 className="text-section font-sans font-light">
              High-Signal{" "}
              <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-accent-blue to-accent-teal">
                Gatherings
              </span>
            </h1>
          </div>
          <p className="font-sans text-sm text-muted max-w-xs leading-relaxed md:text-right">
            From technical deep-dives and neural graphics hackathons to launch mixers — our events drive AI excellence in Gwalior.
          </p>
        </motion.div>

        {/* Search & Filter */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          <GlassCard
            interactive={false}
            className="flex flex-col md:flex-row gap-4 items-center justify-between mb-10 p-4 rounded-2xl"
          >
            {/* Search */}
            <div className="relative w-full md:w-72 flex items-center">
              <Search className="absolute left-3.5 h-3.5 w-3.5 text-muted pointer-events-none" strokeWidth={1.5} />
              <input
                type="text"
                placeholder="Search events, workshops, tags…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="glass-input pl-10 text-sm"
              />
            </div>

            {/* Filter pills */}
            <div className="flex gap-2 shrink-0">
              {(["all", "upcoming", "past"] as const).map((type) => (
                <button
                  key={type}
                  onClick={() => setFilter(type)}
                  className={`rounded-full px-4 py-2 font-sans text-[11px] uppercase tracking-[0.09em] font-semibold transition-all duration-300 border cursor-pointer ${
                    filter === type
                      ? "bg-foreground text-background border-foreground"
                      : "border-foreground/10 bg-foreground/[0.04] text-muted hover:text-foreground hover:border-foreground/20"
                  }`}
                >
                  {type}
                </button>
              ))}
              <div className="flex items-center gap-1.5 ml-2 pl-3 border-l border-foreground/[0.08] text-[10px] font-mono text-muted">
                <Filter className="h-3 w-3" strokeWidth={1.5} />
                {filtered.length} result{filtered.length !== 1 ? "s" : ""}
              </div>
            </div>
          </GlassCard>
        </motion.div>

        {/* Live indicator */}
        {filter === "upcoming" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center gap-2 mb-8 text-[11px] font-mono text-accent-blue"
          >
            <Radio className="h-3.5 w-3.5 animate-pulse" strokeWidth={1.5} />
            <span>CALENDAR ACTIVE · REGISTER FOR RSVPs BELOW</span>
          </motion.div>
        )}

        {/* Events Grid */}
        {loading ? (
          <div className="flex justify-center items-center py-24">
            <div className="flex flex-col items-center gap-3">
              <RefreshCw className="h-6 w-6 text-accent-orange animate-spin" />
              <span className="text-[10px] font-mono uppercase tracking-widest text-muted">Loading schedule...</span>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filtered.map((event, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="flex"
              >
                <GlassCard
                  className={`p-7 flex flex-col justify-between rounded-2xl w-full ${
                    event.status === "upcoming" ? "event-accent-upcoming" : "event-accent-past"
                  }`}
                >
                  {/* Top row */}
                  <div className="flex justify-between items-start mb-5">
                    <span className={`pill ${typeColors[event.type] ?? "pill-muted"}`}>
                      {event.type}
                    </span>
                    <span className={`pill ${event.status === "upcoming" ? "pill-orange" : "pill-muted"}`}>
                      {event.status}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="grow">
                    <h3 className="text-card-title font-sans text-foreground mb-2.5">
                      {event.title}
                    </h3>
                    <p className="font-sans text-sm text-muted leading-relaxed mb-6">
                      {event.description}
                    </p>
                  </div>

                  {/* Meta */}
                  <div className="border-t border-foreground/[0.06] pt-4 mb-5 flex flex-col gap-2 text-xs font-sans text-muted">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-3.5 w-3.5 text-accent-teal shrink-0" strokeWidth={1.5} />
                      {event.date}
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-3.5 w-3.5 text-accent-teal shrink-0" strokeWidth={1.5} />
                      {event.time}
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-3.5 w-3.5 text-accent-teal shrink-0" strokeWidth={1.5} />
                      {event.location}
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {event.tags.map((tag) => (
                        <span key={tag} className="pill pill-muted text-[9px]">#{tag}</span>
                      ))}
                    </div>
                    {event.status === "upcoming" ? (
                      <a
                        href="/join"
                        className="group flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.08em] text-accent-orange hover:text-foreground transition-colors"
                      >
                        Register
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" strokeWidth={1.5} />
                      </a>
                    ) : (
                      <span className="font-mono text-[9px] uppercase tracking-widest text-muted">Ended</span>
                    )}
                  </div>
                </GlassCard>
              </motion.div>
            ))}

            {filtered.length === 0 && (
              <div className="col-span-2 flex flex-col items-center justify-center py-24 border border-dashed border-foreground/10 rounded-2xl gap-4">
                <Search className="h-8 w-8 text-muted opacity-40" strokeWidth={1} />
                <p className="font-sans text-sm text-muted">No events found matching your search.</p>
                <button
                  onClick={() => { setSearch(""); setFilter("all"); }}
                  className="text-xs font-semibold text-accent-blue hover:underline"
                >
                  Clear filters
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
