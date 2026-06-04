"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

// Statik eksport (GitHub Pages) server-redirect'ni qo'llab-quvvatlamaydi,
// shuning uchun client tomonda yo'naltiramiz.
export default function Home() {
  const router = useRouter();
  useEffect(() => {
    router.replace("/dashboard");
  }, [router]);

  return <div className="grid min-h-screen place-items-center text-muted">Yuklanmoqda...</div>;
}
