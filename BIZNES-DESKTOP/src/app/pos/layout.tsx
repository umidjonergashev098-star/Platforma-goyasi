"use client";

import { useAuth } from "@/components/providers/AuthProvider";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";

export default function PosLayout({ children }: { children: ReactNode }) {
  const { token, ready } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const isLogin = pathname === "/pos/login";

  useEffect(() => {
    if (ready && !token && !isLogin) router.replace("/pos/login");
  }, [ready, token, isLogin, router]);

  if (isLogin) return <>{children}</>;

  if (!ready || !token) {
    return <div className="grid min-h-screen place-items-center text-muted">Yuklanmoqda...</div>;
  }

  return <div className="min-h-screen">{children}</div>;
}
