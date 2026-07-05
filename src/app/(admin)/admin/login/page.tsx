"use client";

import React, { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useRouter } from "next/navigation";
import { LogIn, Key, Mail, AlertCircle } from "lucide-react";
import { GlassCard } from "@/components/layout/GlassCard";

export default function AdminLogin() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await signInWithEmailAndPassword(auth, email, password);
      router.push("/admin/dashboard");
    } catch (err: any) {
      console.error("Login failed:", err);
      setError(
        err.code === "auth/user-not-found" || 
        err.code === "auth/wrong-password" || 
        err.code === "auth/invalid-credential"
          ? "Invalid email or password."
          : "An error occurred. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen w-full items-center justify-center overflow-hidden dot-grid px-4 bg-[#09090b]">
      {/* Background spotlights */}
      <div className="pointer-events-none absolute -top-[10%] -left-[10%] h-[500px] w-[500px] rounded-full bg-[#ff6b00]/10 blur-[130px]" />
      <div className="pointer-events-none absolute bottom-[10%] right-[5%] h-[600px] w-[600px] rounded-full bg-[#1a6fff]/10 blur-[150px]" />

      <GlassCard interactive={false} className="w-full max-w-md p-8 md:p-10 rounded-3xl bg-[#09090b]/60 backdrop-blur-xl">
        <div className="flex flex-col items-center mb-8 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/5 mb-4">
            <LogIn className="h-6 w-6 text-[#ff6b00]" strokeWidth={1.2} />
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#ff6b00] block mb-2">
            AI Collective Gwalior
          </span>
          <h1 className="text-2xl font-sans font-light text-[#fafafa]">
            Portal <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-[#1a6fff] to-[#00c4b4]">Authentication</span>
          </h1>
        </div>

        {error && (
          <div className="flex items-center gap-3 rounded-xl border border-red-500/20 bg-red-500/5 p-4 text-xs text-red-400 mb-6 animate-pulse">
            <AlertCircle className="h-4 w-4 shrink-0" strokeWidth={1.5} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleLogin} className="flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <label htmlFor="email" className="admin-label">
              Admin Email
            </label>
            <div className="relative flex items-center">
              <Mail className="absolute left-3.5 h-4 w-4 text-[#71717a] pointer-events-none" strokeWidth={1.2} />
              <input
                required
                type="email"
                id="email"
                placeholder="admin@aicollective.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="admin-input pl-10"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="password" className="admin-label">
              Password
            </label>
            <div className="relative flex items-center">
              <Key className="absolute left-3.5 h-4 w-4 text-[#71717a] pointer-events-none" strokeWidth={1.2} />
              <input
                required
                type="password"
                id="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="admin-input pl-10"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="admin-btn admin-btn-primary w-full mt-2 h-11 transition-all"
          >
            {loading ? (
              <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
            ) : (
              <span>Sign In to Dashboard</span>
            )}
          </button>
        </form>
      </GlassCard>
    </div>
  );
}
