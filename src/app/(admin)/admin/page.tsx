"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function AdminPage() {
  const router = useRouter();
  
  useEffect(() => {
    router.push("/admin/dashboard");
  }, [router]);

  return (
    <div className="flex h-screen w-screen items-center justify-center bg-[#09090b]">
      <div className="h-5 w-5 animate-spin rounded-full border-2 border-[#ff6b00] border-t-transparent" />
    </div>
  );
}
