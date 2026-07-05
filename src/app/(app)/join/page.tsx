"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Mail, MapPin } from "lucide-react";
import { GlassCard } from "@/components/layout/GlassCard";
import { submitJoinRequest } from "@/lib/db";

export default function Join() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "developer",
    github: "",
    linkedin: "",
    bio: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await submitJoinRequest({
        name: formData.name,
        email: formData.email,
        role: formData.role,
        github: formData.github || "",
        linkedin: formData.linkedin || "",
        bio: formData.bio,
      });
      setSubmitted(true);
    } catch (err) {
      console.error("Error submitting join request:", err);
    } finally {
      setSubmitting(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="relative w-full min-h-screen dot-grid px-4 md:px-8 pt-28 md:pt-36 pb-16">
      {/* Background spotlights */}
      <div className="absolute top-[20%] right-[10%] w-[500px] h-[500px] rounded-full bg-accent-blue/10 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[10%] left-[-5%] w-[600px] h-[600px] rounded-full bg-accent-orange/5 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Info Sidebar */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <div>
              <span className="font-mono text-xs text-accent-orange uppercase tracking-widest block mb-3">
                Join the Movement
              </span>
              <h1 className="text-4xl md:text-5xl font-sans tracking-tight font-light leading-tight">
                Connect with the <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-accent-blue to-accent-teal">AI Collective</span>
              </h1>
            </div>
            
            <p className="font-sans text-xs md:text-sm text-muted leading-relaxed">
              We are assembling a core team of builders, researchers, and event organizers in Gwalior. If you are passionate about expanding AI literacy and driving regional deep-tech innovation, apply below.
            </p>

            <div className="flex flex-col gap-4 border-t border-foreground/5 pt-8 font-sans text-xs text-muted">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full border border-foreground/10 bg-foreground/5">
                  <Mail className="h-4 w-4 text-accent-teal" strokeWidth={1.2} />
                </div>
                <div className="flex flex-col">
                  <span className="text-foreground font-semibold">General Queries</span>
                  <span>gwalior@aicollective.com</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full border border-foreground/10 bg-foreground/5">
                  <MapPin className="h-4 w-4 text-accent-teal" strokeWidth={1.2} />
                </div>
                <div className="flex flex-col">
                  <span className="text-foreground font-semibold">Headquarters</span>
                  <span>Incubation Center, IT Park, Gwalior</span>
                </div>
              </div>
            </div>
          </div>

          {/* Form Container */}
          <div className="lg:col-span-7">
            <GlassCard interactive={false} className="p-8 md:p-12 rounded-3xl bg-background/60 backdrop-blur-xl">
              {!submitted ? (
                <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-2">
                      <label htmlFor="name" className="font-sans text-[10px] uppercase tracking-widest text-muted">
                        Full Name
                      </label>
                      <input
                        required
                        type="text"
                        name="name"
                        id="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="John Doe"
                        className="glass-input text-xs"
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label htmlFor="email" className="font-sans text-[10px] uppercase tracking-widest text-muted">
                        Email Address
                      </label>
                      <input
                        required
                        type="email"
                        name="email"
                        id="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="john@example.com"
                        className="glass-input text-xs"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="role" className="font-sans text-[10px] uppercase tracking-widest text-muted">
                      Your Primary Role
                    </label>
                    <select
                      name="role"
                      id="role"
                      value={formData.role}
                      onChange={handleInputChange}
                      className="glass-input text-xs bg-background text-foreground cursor-pointer"
                    >
                      <option value="developer">AI Developer / ML Builder</option>
                      <option value="student">Student / Academic Researcher</option>
                      <option value="founder">Startup Founder / Tech Lead</option>
                      <option value="sponsor">Corporate Partner / Sponsor</option>
                      <option value="enthusiast">AI Enthusiast / Creative</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-2">
                      <label htmlFor="github" className="font-sans text-[10px] uppercase tracking-widest text-muted">
                        GitHub Profile Link
                      </label>
                      <input
                        type="url"
                        name="github"
                        id="github"
                        value={formData.github}
                        onChange={handleInputChange}
                        placeholder="https://github.com/username"
                        className="glass-input text-xs"
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label htmlFor="linkedin" className="font-sans text-[10px] uppercase tracking-widest text-muted">
                        LinkedIn Profile Link
                      </label>
                      <input
                        type="url"
                        name="linkedin"
                        id="linkedin"
                        value={formData.linkedin}
                        onChange={handleInputChange}
                        placeholder="https://linkedin.com/in/username"
                        className="glass-input text-xs"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="bio" className="font-sans text-[10px] uppercase tracking-widest text-muted">
                      Why do you want to join? (Brief description of your projects/interests)
                    </label>
                    <textarea
                      required
                      name="bio"
                      id="bio"
                      rows={4}
                      value={formData.bio}
                      onChange={handleInputChange}
                      placeholder="Tell us what you are building or hoping to contribute to the Gwalior chapter..."
                      className="glass-input text-xs resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="group inline-flex items-center justify-center gap-2 rounded-xl bg-accent-orange py-3.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-orange-600 transition-all duration-300 active:scale-95 cursor-pointer mt-4 disabled:opacity-50"
                  >
                    {submitting ? "Submitting..." : "Submit Application"}
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.2} />
                  </button>
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center text-center py-12"
                >
                  <CheckCircle2 className="h-16 w-16 text-accent-teal mb-6" strokeWidth={1} />
                  <h3 className="font-sans text-xl font-semibold text-foreground mb-2">Application Received</h3>
                  <p className="font-sans text-xs text-muted max-w-sm leading-relaxed mb-6">
                    Thank you for applying to the AI Collective Gwalior Chapter, <span className="text-foreground font-medium">{formData.name}</span>. Our organizing team will review your profile and reach out to you at <span className="text-foreground font-medium">{formData.email}</span> with Luma invitations.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="font-mono text-[10px] uppercase tracking-widest text-accent-orange hover:text-foreground transition-colors"
                  >
                    Submit another response
                  </button>
                </motion.div>
              )}
            </GlassCard>
          </div>
        </div>
      </div>
    </div>
  );
}
