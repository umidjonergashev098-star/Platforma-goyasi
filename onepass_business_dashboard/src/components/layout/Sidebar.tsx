"use client";

import { cn } from "@/lib/cn";
import {
  BarChart3,
  LayoutDashboard,
  Megaphone,
  Package,
  ScanLine,
  Settings,
  UserCog,
  Users,
  Warehouse,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV = [
  { href: "/dashboard", label: "Asosiy", icon: LayoutDashboard },
  { href: "/customers", label: "Mijozlar", icon: Users },
  { href: "/inventory", label: "Ombor", icon: Warehouse },
  { href: "/promotions", label: "Aksiyalar", icon: Megaphone },
  { href: "/products", label: "Mahsulotlar", icon: Package },
  { href: "/employees", label: "Xodimlar", icon: UserCog },
  { href: "/statistics", label: "Statistika", icon: BarChart3 },
  { href: "/settings", label: "Sozlamalar", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-border bg-surface px-4 py-6 md:flex">
      <Link href="/dashboard" className="mb-8 flex items-center gap-3 px-2">
        <span className="gold-gradient flex h-10 w-10 items-center justify-center rounded-xl text-xl font-black text-background">
          1
        </span>
        <div className="leading-tight">
          <div className="text-base font-bold">
            One<span className="text-gold">Pass</span>
          </div>
          <div className="text-[11px] text-muted">Biznes</div>
        </div>
      </Link>

      <nav className="flex flex-1 flex-col gap-1">
        {NAV.map((item) => {
          const active = pathname === item.href || pathname.startsWith(item.href + "/");
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition",
                active
                  ? "gold-gradient font-semibold text-background shadow-gold"
                  : "text-muted hover:bg-white/5 hover:text-white",
              )}
            >
              <Icon size={19} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-4 space-y-3">
        <Link
          href="/pos"
          className="flex items-center gap-3 rounded-xl border border-gold/40 px-3 py-2.5 text-sm text-gold transition hover:bg-gold/10"
        >
          <ScanLine size={19} />
          Kassa (POS)
        </Link>
        <div className="rounded-xl bg-card p-3 text-[11px] text-muted shadow-neu-sm">
          OOO ONEPASS NASIB
          <br />
          INN: 312748513
        </div>
      </div>
    </aside>
  );
}
