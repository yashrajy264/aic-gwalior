"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Music, Plus, Minus } from "lucide-react";
import { GlassCard } from "@/components/layout/GlassCard";

interface FAQItem {
  question: string;
  answer: string;
}

export default function About() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const team = [
    {
      name: "Yashraj Singh Yadav",
      role: "Chapter Founder / Organizer",
      org: "AI Collective Gwalior",
      bio: "Leading local developer ecosystems and building localized tech frameworks for central India.",
    },
    {
      name: "Advisory Board",
      role: "Ecosystem Mentors",
      org: "Academic & VC Network",
      bio: "Providing technical supervision and VC tracks for high-potential Gwalior startups.",
    },
  ];

  const faqs: FAQItem[] = [
    {
      question: "What is the relationship between the Gwalior Chapter and global AI Collective?",
      answer: "We are an officially recognized regional chapter. While we align with the global AI Collective's mission to build the human layer of AI, our programs, events, and research focus specifically on Gwalior's local developer talent, academic partnerships, and regional challenges.",
    },
    {
      question: "Who can join the Gwalior Chapter?",
      answer: "We welcome developers, ML researchers, designers, founders, and students from Gwalior and surrounding regions. Whether you are building complex LLM tools or exploring AI application integration, there is a track for you.",
    },
    {
      question: "What is the 'Raga-Logic' Initiative?",
      answer: "It is a research framework unique to our Gwalior chapter. We explore the mathematical rules of Indian classical music (specifically from the historic Gwalior Gharana) as deterministic datasets, testing music generation models, transformers, and GANs on structured raga parameters.",
    },
    {
      question: "Is there a fee to attend meetups or workshops?",
      answer: "No. The AI Collective Gwalior Chapter operates as a community-first, nonprofit platform. Our events, workshops, and panels are free to attend, supported by our local and global corporate partners.",
    },
  ];

  return (
    <div className="relative w-full min-h-screen dot-grid px-4 md:px-8 pt-28 md:pt-36 pb-16">
      {/* Background gradients */}
      <div className="absolute top-[20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-accent-blue/10 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[-5%] w-[600px] h-[600px] rounded-full bg-accent-orange/5 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 pt-8">
        {/* Title */}
        <div className="flex flex-col items-center text-center mb-20">
          <span className="font-mono text-xs text-accent-orange uppercase tracking-widest mb-3">Our Mission</span>
          <h1 className="text-4xl md:text-6xl font-sans tracking-tight font-light max-w-3xl leading-tight">
            Building the <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-accent-blue via-foreground to-accent-teal">Talent Infrastructure</span> for Central India
          </h1>
        </div>

        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-32">
          <div className="lg:col-span-7 flex flex-col gap-6">
            <h2 className="text-2xl md:text-3xl font-sans font-light tracking-tight text-foreground">
              Bridging the gap between Tier-2 potential and Global AI networks.
            </h2>
            <p className="font-sans text-xs md:text-sm text-muted leading-relaxed">
              India's Tier-2 cities represent an untapped reservoir of technical engineering talent. The AI Collective Gwalior Chapter was founded to provide developers, students from premier institutes (like IIITM Gwalior, MITS, and ITM), and local startups with immediate access to state-of-the-art AI networks, VC tracks, and global mentorship.
            </p>
            <p className="font-sans text-xs md:text-sm text-muted leading-relaxed">
              By hosting regular hackathons, LLM bootcamps, and developer mixers, we ensure that geographic location is no longer a barrier to building top-tier intelligence systems.
            </p>
          </div>

          <div className="lg:col-span-5">
            <GlassCard className="p-8 rounded-2xl bg-background/60 backdrop-blur-xl">
              <Music className="h-7 w-7 text-accent-blue mb-4" strokeWidth={1.2} />
              <h3 className="font-sans text-lg font-semibold tracking-wide text-foreground mb-2">City of Music Connection</h3>
              <p className="font-sans text-xs text-muted leading-relaxed">
                As the birthplace of Mian Tansen and a UNESCO designated City of Music, Gwalior possesses an artistic heritage rooted in complex pattern generation. We translate these historical improvisational algorithms into the modern language of neural computing.
              </p>
            </GlassCard>
          </div>
        </div>

        {/* Team Grid */}
        <div className="mb-32">
          <div className="flex flex-col items-center text-center mb-16">
            <span className="font-mono text-xs text-accent-teal uppercase tracking-widest mb-3">Chapter Leadership</span>
            <h2 className="text-3xl md:text-4xl font-sans tracking-tight font-light">The Founders & Mentors</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {team.map((member, idx) => (
              <GlassCard
                key={idx}
                className="group p-8 rounded-2xl bg-gradient-to-b from-foreground/[0.02] to-transparent"
              >
                <h3 className="font-sans text-lg font-semibold tracking-wide text-foreground">{member.name}</h3>
                <span className="font-mono text-[9px] text-accent-orange uppercase tracking-wider block mt-1 mb-4">
                  {member.role} &bull; {member.org}
                </span>
                <p className="font-sans text-xs text-muted leading-relaxed">{member.bio}</p>
              </GlassCard>
            ))}
          </div>
        </div>

        {/* FAQs */}
        <div className="max-w-3xl mx-auto mb-16">
          <div className="flex flex-col items-center text-center mb-12">
            <span className="font-mono text-xs text-accent-orange uppercase tracking-widest mb-3">FAQ</span>
            <h2 className="text-2xl md:text-3xl font-sans tracking-tight font-light">Common Inquiries</h2>
          </div>

          <div className="flex flex-col gap-4">
            {faqs.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={idx}
                  className="rounded-xl border border-foreground/5 bg-foreground/[0.01] backdrop-blur-md overflow-hidden transition-all duration-300"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex justify-between items-center p-6 text-left"
                  >
                    <span className="font-sans text-xs md:text-sm font-semibold tracking-wide text-foreground">
                      {faq.question}
                    </span>
                    <span className="text-muted ml-4">
                      {isOpen ? <Minus className="h-4 w-4" strokeWidth={1.2} /> : <Plus className="h-4 w-4" strokeWidth={1.2} />}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-6 pt-2 border-t border-foreground/5 font-sans text-xs text-muted leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
