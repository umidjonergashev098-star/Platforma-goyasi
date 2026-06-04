"use client";

import { useAuth } from "@/components/providers/AuthProvider";
import { Button } from "@/components/ui/Button";
import { config } from "@/lib/config";
import { posApi, posMock, type PosProduct, type PosReceipt } from "@/lib/data";
import { sum } from "@/lib/format";
import { useApiData } from "@/lib/useApiData";
import { CheckCircle2, LogOut, Minus, Plus, ScanLine, Search, ShoppingCart, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";

type Pay = "CASH" | "CARD" | "QR";

export default function PosPage() {
  const router = useRouter();
  const { logout } = useAuth();
  const { data: session } = useApiData(() => posApi.session(), posMock.session);
  const { data: products, loading } = useApiData(() => posApi.products(), posMock.products);

  const [query, setQuery] = useState("");
  const [cart, setCart] = useState<Record<string, number>>({});
  const [qrHash, setQrHash] = useState("");
  const [pay, setPay] = useState<Pay>("CASH");
  const [receipt, setReceipt] = useState<PosReceipt | null>(null);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const discountPercent = session?.business.discountPercent ?? 25;
  const list = products ?? [];

  const filtered = useMemo(
    () => list.filter((p) => p.name.toLowerCase().includes(query.toLowerCase())),
    [list, query],
  );

  const cartLines = useMemo(
    () =>
      Object.entries(cart)
        .map(([id, qty]) => {
          const p = list.find((x) => x.id === id);
          return p ? { ...p, qty } : null;
        })
        .filter(Boolean) as (PosProduct & { qty: number })[],
    [cart, list],
  );

  const subtotal = cartLines.reduce((s, l) => s + l.price * l.qty, 0);
  const discount = Math.round((subtotal * discountPercent) / 100);
  const total = subtotal - discount;

  function add(id: string) {
    setCart((c) => ({ ...c, [id]: (c[id] ?? 0) + 1 }));
  }
  function dec(id: string) {
    setCart((c) => {
      const n = (c[id] ?? 0) - 1;
      const next = { ...c };
      if (n <= 0) delete next[id];
      else next[id] = n;
      return next;
    });
  }
  function clearCart() {
    setCart({});
    setQrHash("");
  }

  async function checkout() {
    setError(null);
    if (cartLines.length === 0) return setError("Savat bo'sh");
    if (!qrHash.trim()) return setError("Mijoz QR kodini kiriting yoki skanerlang");
    setProcessing(true);
    try {
      if (config.useMock) {
        const lines = cartLines.map((l) => ({ name: l.name, qty: l.qty, price: l.price, total: l.price * l.qty }));
        setReceipt({
          transactionId: `mock-${Date.now()}`,
          lines,
          subtotal,
          discountPercent,
          discount,
          total,
          paymentType: pay,
          customer: { name: "Demo mijoz", phone: "+998 90 *** ** **" },
        });
      } else {
        const res = await posApi.checkout({
          qrHash: qrHash.trim(),
          items: cartLines.map((l) => ({ productId: l.id, qty: l.qty })),
          paymentType: pay,
        });
        setReceipt(res);
      }
      clearCart();
    } catch (e) {
      setError(String((e as Error)?.message ?? "Xato").replace(/^API \d+:\s*/, "").slice(0, 140) || "To'lovda xato");
    } finally {
      setProcessing(false);
    }
  }

  return (
    <div className="flex h-screen flex-col">
      {/* Header */}
      <header className="flex items-center justify-between border-b border-border bg-surface px-5 py-3">
        <div className="flex items-center gap-3">
          <span className="gold-gradient grid h-9 w-9 place-items-center rounded-lg text-background">
            <ScanLine size={18} />
          </span>
          <div>
            <div className="text-sm font-semibold">{session?.business.name ?? "Kassa"}</div>
            <div className="text-xs text-muted">
              Bugun: {session?.today.count ?? 0} sotuv · {sum(session?.today.total ?? 0)}
            </div>
          </div>
        </div>
        <button
          onClick={() => {
            logout();
            router.replace("/pos/login");
          }}
          className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-muted hover:text-danger"
        >
          <LogOut size={16} /> Chiqish
        </button>
      </header>

      <div className="flex min-h-0 flex-1">
        {/* Mahsulot katalogi */}
        <div className="flex min-w-0 flex-1 flex-col p-4">
          <div className="mb-3 flex items-center gap-2 rounded-xl border border-border bg-surface px-4">
            <Search size={18} className="text-muted" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Mahsulot qidirish..."
              className="w-full bg-transparent py-3 text-sm outline-none placeholder:text-muted/60"
            />
          </div>
          {loading ? (
            <div className="grid flex-1 place-items-center text-muted">Yuklanmoqda...</div>
          ) : (
            <div className="grid flex-1 grid-cols-2 content-start gap-3 overflow-y-auto sm:grid-cols-3 lg:grid-cols-4">
              {filtered.map((p) => (
                <button
                  key={p.id}
                  onClick={() => add(p.id)}
                  className="flex flex-col rounded-xl bg-card p-4 text-left shadow-neu-sm transition active:scale-[0.97] hover:ring-1 hover:ring-gold/40"
                >
                  <span className="text-sm font-semibold">{p.name}</span>
                  <span className="mt-1 text-xs text-muted">{p.category}</span>
                  <span className="mt-3 font-bold text-gold">{sum(p.price)}</span>
                </button>
              ))}
              {filtered.length === 0 && (
                <p className="col-span-full py-10 text-center text-sm text-muted">Mahsulot topilmadi</p>
              )}
            </div>
          )}
        </div>

        {/* Savat / chek */}
        <aside className="flex w-[380px] shrink-0 flex-col border-l border-border bg-surface">
          <div className="flex items-center gap-2 border-b border-border px-5 py-4">
            <ShoppingCart size={18} className="text-gold" />
            <h2 className="font-semibold">Savat</h2>
            {cartLines.length > 0 && (
              <button onClick={clearCart} className="ml-auto text-xs text-muted hover:text-danger">
                Tozalash
              </button>
            )}
          </div>

          <div className="min-h-0 flex-1 space-y-2 overflow-y-auto px-4 py-3">
            {cartLines.length === 0 && (
              <p className="py-10 text-center text-sm text-muted">Mahsulot tanlang</p>
            )}
            {cartLines.map((l) => (
              <div key={l.id} className="flex items-center gap-2 rounded-xl bg-card p-3">
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-medium">{l.name}</div>
                  <div className="text-xs text-muted">{sum(l.price)}</div>
                </div>
                <button onClick={() => dec(l.id)} className="grid h-7 w-7 place-items-center rounded-lg bg-surface text-muted hover:text-white">
                  <Minus size={14} />
                </button>
                <span className="w-5 text-center text-sm">{l.qty}</span>
                <button onClick={() => add(l.id)} className="grid h-7 w-7 place-items-center rounded-lg bg-surface text-gold">
                  <Plus size={14} />
                </button>
                <button onClick={() => dec(l.id)} className="ml-1 text-muted hover:text-danger">
                  <Trash2 size={15} />
                </button>
              </div>
            ))}
          </div>

          {/* To'lov bloki */}
          <div className="space-y-3 border-t border-border px-5 py-4">
            <div className="flex items-center gap-2 rounded-xl border border-border bg-card px-3">
              <ScanLine size={16} className="text-gold" />
              <input
                value={qrHash}
                onChange={(e) => setQrHash(e.target.value)}
                placeholder="Mijoz QR kodi (hash)"
                className="w-full bg-transparent py-2.5 text-sm outline-none placeholder:text-muted/60"
              />
            </div>

            <div className="grid grid-cols-3 gap-2">
              {(["CASH", "CARD", "QR"] as Pay[]).map((m) => (
                <button
                  key={m}
                  onClick={() => setPay(m)}
                  className={
                    pay === m
                      ? "gold-gradient rounded-lg py-2 text-xs font-semibold text-background"
                      : "rounded-lg border border-border py-2 text-xs text-muted"
                  }
                >
                  {m === "CASH" ? "Naqd" : m === "CARD" ? "Karta" : "QR"}
                </button>
              ))}
            </div>

            <div className="space-y-1 text-sm">
              <Row label="Jami" value={sum(subtotal)} />
              <Row label={`Chegirma (${discountPercent}%)`} value={`-${sum(discount)}`} green />
              <div className="flex justify-between border-t border-border pt-2 text-base font-bold">
                <span>To'lov</span>
                <span className="text-gold">{sum(total)}</span>
              </div>
            </div>

            {error && <p className="text-xs text-danger">{error}</p>}

            <Button className="w-full" disabled={processing || cartLines.length === 0} onClick={checkout}>
              {processing ? "Amalga oshirilmoqda..." : "To'lovni qabul qilish"}
            </Button>
          </div>
        </aside>
      </div>

      {/* Chek modal */}
      {receipt && <ReceiptModal receipt={receipt} onClose={() => setReceipt(null)} />}
    </div>
  );
}

function Row({ label, value, green }: { label: string; value: string; green?: boolean }) {
  return (
    <div className="flex justify-between">
      <span className="text-muted">{label}</span>
      <span className={green ? "text-success" : ""}>{value}</span>
    </div>
  );
}

function ReceiptModal({ receipt, onClose }: { receipt: PosReceipt; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/60 p-4">
      <div className="w-full max-w-sm rounded-2xl bg-card p-6 shadow-neu">
        <CheckCircle2 className="mx-auto text-success" size={52} />
        <h2 className="mt-3 text-center text-xl font-bold">To'lov qabul qilindi</h2>
        {receipt.customer.name && (
          <p className="mt-1 text-center text-xs text-muted">{receipt.customer.name}</p>
        )}
        <div className="my-4 space-y-1.5 border-y border-dashed border-border py-4 text-sm">
          {receipt.lines.map((l, i) => (
            <div key={i} className="flex justify-between">
              <span className="text-muted">
                {l.name} × {l.qty}
              </span>
              <span>{sum(l.total)}</span>
            </div>
          ))}
        </div>
        <div className="space-y-1 text-sm">
          <Row label="Jami" value={sum(receipt.subtotal)} />
          <Row label={`Chegirma (${receipt.discountPercent}%)`} value={`-${sum(receipt.discount)}`} green />
          <div className="flex justify-between pt-1 text-base font-bold">
            <span>To'langan</span>
            <span className="text-gold">{sum(receipt.total)}</span>
          </div>
        </div>
        <Button className="mt-6 w-full" onClick={onClose}>
          Yangi sotuv
        </Button>
      </div>
    </div>
  );
}
