"use client";

import { cn } from "@/lib/cn";
import {
  BarChart3,
  ChefHat,
  ClipboardList,
  Clock,
  Gift,
  LayoutDashboard,
  Megaphone,
  Package,
  PieChart,
  Receipt,
  ReceiptText,
  Scale,
  ScanLine,
  Send,
  Settings,
  Sparkles,
  Trophy,
  Truck,
  UserCog,
  Users,
  Wallet,
  Warehouse,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { LucideIcon } from "lucide-react";
import { demoConfig } from "@/lib/business-context";
import type { BusinessFeatures } from "@/lib/inventory";

interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
  badge?: string;
  // Shu funksiya yoqilgan bo'lsagina ko'rsatiladi (biznes turiga qarab)
  requiresFeature?: keyof BusinessFeatures;
}
interface NavSection {
  title?: string;
  items: NavItem[];
}

const SECTIONS: NavSection[] = [
  { items: [{ href: "/dashboard", label: "Asosiy", icon: LayoutDashboard }] },
  {
    title: "Savdo",
    items: [
      { href: "/sales", label: "Sotuvlar", icon: Receipt },
      { href: "/shifts", label: "Kassa smenalari", icon: Clock },
      { href: "/pos", label: "Kassa (POS)", icon: ScanLine },
    ],
  },
  {
    title: "Ombor",
    items: [
      { href: "/inventory", label: "Ombor / Qoldiq", icon: Warehouse },
      { href: "/stocktake", label: "Inventarizatsiya", icon: ClipboardList },
      { href: "/procurement", label: "Xaridlar", icon: Truck },
      { href: "/recipes", label: "Texnologik karta", icon: ChefHat, requiresFeature: "production" },
      { href: "/products", label: "Mahsulotlar", icon: Package },
    ],
  },
  {
    title: "Mijozlar & Marketing",
    items: [
      { href: "/customers", label: "Mijozlar", icon: Users },
      { href: "/loyalty", label: "Loyalty / Nakopitel", icon: Sparkles, badge: "NEW" },
      { href: "/contests", label: "Konkurslar", icon: Trophy, badge: "NEW" },
      { href: "/rewards", label: "Mukofotlar", icon: Gift, badge: "NEW" },
      { href: "/promotions", label: "Aksiyalar", icon: Megaphone },
      { href: "/marketing", label: "Push / SMS", icon: Send },
    ],
  },
  {
    title: "Moliya",
    items: [
      { href: "/finance", label: "Moliya", icon: Wallet },
      { href: "/debts", label: "Qarzlar", icon: Scale },
      { href: "/fiscal", label: "Soliq / Fiskal", icon: ReceiptText },
    ],
  },
  {
    title: "Tahlil",
    items: [
      { href: "/reports", label: "Hisobotlar", icon: BarChart3 },
      { href: "/statistics", label: "Statistika", icon: PieChart },
    ],
  },
  {
    title: "Tizim",
    items: [
      { href: "/employees", label: "Xodimlar", icon: UserCog },
      { href: "/settings", label: "Sozlamalar", icon: Settings },
    ],
  },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-border bg-surface md:flex">
      <Link href="/dashboard" className="flex items-center gap-3 px-6 py-5">
        <span className="gold-gradient flex h-10 w-10 items-center justify-center rounded-xl text-xl font-black text-background">
          1
        </span>
        <div className="leading-tight">
          <div className="text-base font-bold">
            One<span className="text-gold">Pass</span>
          </div>
          <div className="text-[11px] text-muted">Biznes ERP</div>
        </div>
      </Link>

      <nav className="flex-1 space-y-4 overflow-y-auto px-3 pb-4">
        {SECTIONS.map((section, si) => {
          // Biznes turiga mos kelmaydigan bo'limlarni yashiramiz
          const items = section.items.filter(
            (item) => !item.requiresFeature || demoConfig.features[item.requiresFeature],
          );
          if (items.length === 0) return null;
          return (
            <div key={si}>
              {section.title && (
                <div className="px-3 pb-1.5 pt-1 text-[10px] font-semibold uppercase tracking-wider text-muted/70">
                  {section.title}
                </div>
              )}
              <div className="space-y-0.5">
                {items.map((item) => {
                  const active = pathname === item.href || pathname.startsWith(item.href + "/");
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={cn(
                        "flex items-center gap-3 rounded-xl px-3 py-2 text-sm transition",
                        active
                          ? "gold-gradient font-semibold text-background shadow-gold"
                          : "text-muted hover:bg-white/5 hover:text-white",
                      )}
                    >
                      <Icon size={18} />
                      <span className="flex-1">{item.label}</span>
                      {item.badge && (
                        <span className={cn("rounded px-1.5 py-0.5 text-[9px] font-bold", active ? "bg-background/20 text-background" : "bg-gold/20 text-gold")}>
                          {item.badge}
                        </span>
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>
          );
        })}
      </nav>

      <div className="border-t border-border px-4 py-3 text-[11px] text-muted">
        OOO ONEPASS NASIB · INN: 312748513
      </div>
    </aside>
  );
}
