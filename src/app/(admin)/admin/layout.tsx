"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { onAuthStateChanged, User, signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useRouter, usePathname } from "next/navigation";
import "./admin-theme.css";

interface AuthContextType {
  user: User | null;
  loading: boolean;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  logout: async () => {},
});

export const useAuth = () => useContext(AuthContext);

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (usr) => {
      setUser(usr);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!loading) {
      const isLoginPage = pathname === "/admin/login";
      if (!user && !isLoginPage) {
        router.push("/admin/login");
      } else if (user && isLoginPage) {
        router.push("/admin/dashboard");
      }
    }
  }, [user, loading, pathname, router]);

  const logout = async () => {
    await signOut(auth);
    router.push("/admin/login");
  };

  if (loading) {
    return (
      <div className="flex h-screen w-screen items-center justify-center bg-[#09090b] text-[#fafafa] font-sans">
        <div className="flex flex-col items-center gap-4">
          <div className="h-6 w-6 animate-spin rounded-full border-2 border-[#ff6b00] border-t-transparent" />
          <span className="text-xs uppercase tracking-widest text-muted">Loading Portal...</span>
        </div>
      </div>
    );
  }

  const isLoginPage = pathname === "/admin/login";
  if (!user && !isLoginPage) {
    return (
      <div className="flex h-screen w-screen items-center justify-center bg-[#09090b] text-[#fafafa]">
        <span className="text-xs uppercase tracking-widest text-muted">Redirecting to Login...</span>
      </div>
    );
  }

  return (
    <AuthContext.Provider value={{ user, loading, logout }}>
      <div className="min-h-screen bg-[#09090b] text-[#fafafa] font-sans selection:bg-[#ff6b00]/30 selection:text-white">
        {children}
      </div>
    </AuthContext.Provider>
  );
}
