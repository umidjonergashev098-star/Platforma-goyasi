"use client";

import { useAuth } from "@/components/providers/AuthProvider";
import { businessProfile } from "@/data/mock";
import { Bell, ChevronDown, Globe, LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function Topbar() {
  const { logout } = useAuth();
  const router = useRouter();
  const [menu, setMenu] = useState(false);

  function handleLogout() {
    logout();
    router.replace("/login");
  }

  return (
    <header className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-background/80 px-6 py-4 backdrop-blur">
      <div>
        <div className="text-sm font-semibold">{businessProfile.name}</div>
        <div className="text-xs text-muted">{businessProfile.category}</div>
      </div>

      <div className="flex items-center gap-3">
        <button className="flex items-center gap-1 rounded-lg px-2 py-1.5 text-sm text-muted hover:text-white">
          <Globe size={16} /> UZ <ChevronDown size={14} />
        </button>

        <button className="relative grid h-10 w-10 place-items-center rounded-full bg-card shadow-neu-sm">
          <Bell size={18} />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-danger" />
        </button>

        <div className="relative">
          <button
            onClick={() => setMenu((v) => !v)}
            className="flex items-center gap-2 rounded-full bg-card py-1 pl-1 pr-3 shadow-neu-sm"
          >
            <span className="gold-gradient grid h-8 w-8 place-items-center rounded-full text-sm font-bold text-background">
              B
            </span>
            <span className="text-sm">Biznes egasi</span>
            <ChevronDown size={14} className="text-muted" />
          </button>
          {menu && (
            <div className="absolute right-0 mt-2 w-44 overflow-hidden rounded-xl border border-border bg-card shadow-neu">
              <button
                onClick={handleLogout}
                className="flex w-full items-center gap-2 px-4 py-3 text-sm text-danger hover:bg-white/5"
              >
                <LogOut size={16} /> Chiqish
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
