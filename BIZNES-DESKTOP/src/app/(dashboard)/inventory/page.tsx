"use client";

import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Loading } from "@/components/ui/Loading";
import { NeuCard } from "@/components/ui/NeuCard";
import { PageHeader } from "@/components/ui/PageHeader";
import { config } from "@/lib/config";
import { displayDate, displayTime, sum } from "@/lib/format";
import {
  inventoryApi,
  inventoryMock,
  movementTypeLabel,
  unitLabel,
  type Movement,
  type StockItem,
} from "@/lib/inventory";
import { useApiData } from "@/lib/useApiData";
import { useEffect, useState } from "react";

type Tab = "stock" | "receiving" | "writeoff" | "movements";

export default function InventoryPage() {
  const { data: cfg } = useApiData(() => inventoryApi.config(), inventoryMock.config);
  const { data: stockData, loading } = useApiData(() => inventoryApi.stock(), inventoryMock.stock);
  const { data: movData } = useApiData(() => inventoryApi.movements(), inventoryMock.movements);

  const [tab, setTab] = useState<Tab>("stock");
  const [stock, setStock] = useState<StockItem[]>([]);
  const [movements, setMovements] = useState<Movement[]>([]);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    if (stockData) setStock(stockData);
  }, [stockData]);
  useEffect(() => {
    if (movData) setMovements(movData);
  }, [movData]);

  const features = cfg?.features;
  const showReceiving = features?.receiving ?? true;
  const showWriteoff = features?.writeoff ?? true;
  const showSizeColor = features?.sizeColor ?? false;

  function flash(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(null), 2500);
  }

  function applyMovement(productId: string, delta: number, type: string, reason: string, costPrice: number) {
    setStock((prev) =>
      prev.map((s) => (s.id === productId ? { ...s, stock: s.stock + delta, lowStock: s.stock + delta <= s.minStock && s.minStock > 0 } : s)),
    );
    const prod = stock.find((s) => s.id === productId);
    setMovements((prev) => [
      {
        id: `local-${Date.now()}`,
        productName: prod?.name ?? "",
        unit: prod?.unit ?? "PIECE",
        type,
        qty: delta,
        costPrice,
        reason,
        supplier: "",
        createdAt: new Date().toISOString(),
      },
      ...prev,
    ]);
  }

  const tabs: { id: Tab; label: string; show: boolean }[] = [
    { id: "stock", label: "Ostatka (qoldiq)", show: true },
    { id: "receiving", label: "Prixod (kirim)", show: showReceiving },
    { id: "writeoff", label: "Spisaniye", show: showWriteoff },
    { id: "movements", label: "Harakatlar", show: true },
  ];

  return (
    <>
      <PageHeader
        title="Ombor"
        subtitle="Qoldiq, prixod, spisaniye va harakatlar (1C/Linko uslubida)"
        action={cfg && <Badge tone="gold">{cfg.label}</Badge>}
      />

      {toast && (
        <div className="mb-4 rounded-xl bg-success/15 px-4 py-3 text-sm text-success">{toast}</div>
      )}

      <div className="mb-5 flex flex-wrap gap-2">
        {tabs.filter((t) => t.show).map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={
              tab === t.id
                ? "gold-gradient rounded-xl px-4 py-2 text-sm font-semibold text-background"
                : "rounded-xl border border-border px-4 py-2 text-sm text-muted hover:text-white"
            }
          >
            {t.label}
          </button>
        ))}
      </div>

      {loading ? (
        <Loading />
      ) : tab === "stock" ? (
        <StockTab stock={stock} showSizeColor={showSizeColor} />
      ) : tab === "receiving" ? (
        <ReceivingTab
          stock={stock}
          onDone={(productId, qty, cost) => {
            applyMovement(productId, qty, "RECEIVING", "", cost);
            flash("Prixod muvaffaqiyatli qabul qilindi");
            setTab("stock");
          }}
        />
      ) : tab === "writeoff" ? (
        <WriteoffTab
          stock={stock}
          onDone={(productId, qty, reason) => {
            applyMovement(productId, -qty, "WRITEOFF", reason, 0);
            flash("Spisaniye amalga oshirildi");
            setTab("movements");
          }}
        />
      ) : (
        <MovementsTab movements={movements} />
      )}
    </>
  );
}

// ───────────────────────── Ostatka ─────────────────────────
function StockTab({ stock, showSizeColor }: { stock: StockItem[]; showSizeColor: boolean }) {
  const totalValue = stock.reduce((s, p) => s + p.stockValue, 0);
  const lowCount = stock.filter((p) => p.lowStock).length;

  return (
    <>
      <div className="mb-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <NeuCard><div className="text-xs text-muted">Mahsulot turlari</div><div className="mt-1 text-2xl font-bold">{stock.length}</div></NeuCard>
        <NeuCard><div className="text-xs text-muted">Ombor qiymati (tannarx)</div><div className="mt-1 text-2xl font-bold text-gold">{sum(totalValue)}</div></NeuCard>
        <NeuCard><div className="text-xs text-muted">Kam qolgan</div><div className="mt-1 text-2xl font-bold text-danger">{lowCount}</div></NeuCard>
      </div>

      <NeuCard>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-sm">
            <thead>
              <tr className="text-left text-xs text-muted">
                <th className="pb-3 font-medium">Nomi</th>
                {showSizeColor && <th className="pb-3 font-medium">O'lcham / Rang</th>}
                <th className="pb-3 font-medium">Birlik</th>
                <th className="pb-3 font-medium">Tannarx</th>
                <th className="pb-3 font-medium">Narx</th>
                <th className="pb-3 font-medium">Qoldiq</th>
                <th className="pb-3 text-right font-medium">Qiymat</th>
              </tr>
            </thead>
            <tbody>
              {stock.map((p) => (
                <tr key={p.id} className="border-t border-border">
                  <td className="py-3 font-medium">
                    {p.name}
                    {p.barcode && <span className="ml-2 text-[11px] text-muted">#{p.barcode}</span>}
                  </td>
                  {showSizeColor && (
                    <td className="py-3 text-muted">{[p.size, p.color].filter(Boolean).join(" / ") || "-"}</td>
                  )}
                  <td className="py-3 text-muted">{unitLabel(p.unit)}</td>
                  <td className="py-3 text-muted">{sum(p.costPrice)}</td>
                  <td className="py-3">{p.price > 0 ? sum(p.price) : "-"}</td>
                  <td className="py-3">
                    <span className={p.lowStock ? "text-danger" : ""}>
                      {p.stock} {unitLabel(p.unit)}
                    </span>
                    {p.lowStock && <Badge tone="danger" className="ml-2">Kam</Badge>}
                  </td>
                  <td className="py-3 text-right">{sum(p.stockValue)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </NeuCard>
    </>
  );
}

// ───────────────────────── Prixod ─────────────────────────
function ReceivingTab({
  stock,
  onDone,
}: {
  stock: StockItem[];
  onDone: (productId: string, qty: number, cost: number) => void;
}) {
  const [productId, setProductId] = useState(stock[0]?.id ?? "");
  const [qty, setQty] = useState("");
  const [cost, setCost] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit() {
    setError(null);
    const q = Number(qty);
    if (!productId || !q || q <= 0) return setError("Mahsulot va musbat miqdor kiriting");
    setSaving(true);
    try {
      if (!config.useMock) {
        await inventoryApi.receiving({ items: [{ productId, qty: q, costPrice: cost ? Number(cost) : undefined }] });
      }
      onDone(productId, q, cost ? Number(cost) : 0);
      setQty("");
      setCost("");
    } catch (e) {
      setError("Xato yuz berdi");
    } finally {
      setSaving(false);
    }
  }

  return (
    <NeuCard className="max-w-xl">
      <h3 className="mb-4 text-base font-semibold">Prixod (kirim qilish)</h3>
      <div className="space-y-4">
        <label className="block">
          <span className="mb-1.5 block text-xs text-muted">Mahsulot</span>
          <select value={productId} onChange={(e) => setProductId(e.target.value)} className="w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm outline-none focus:border-gold">
            {stock.map((p) => (
              <option key={p.id} value={p.id} className="bg-card">{p.name} ({unitLabel(p.unit)})</option>
            ))}
          </select>
        </label>
        <div className="grid grid-cols-2 gap-4">
          <Input label="Miqdor" type="number" value={qty} onChange={(e) => setQty(e.target.value)} placeholder="0" />
          <Input label="Tannarx (so'm, ixtiyoriy)" type="number" value={cost} onChange={(e) => setCost(e.target.value)} placeholder="0" />
        </div>
        {error && <p className="text-sm text-danger">{error}</p>}
        <Button onClick={submit} disabled={saving}>{saving ? "Saqlanmoqda..." : "Kirim qilish"}</Button>
      </div>
    </NeuCard>
  );
}

// ───────────────────────── Spisaniye ─────────────────────────
function WriteoffTab({
  stock,
  onDone,
}: {
  stock: StockItem[];
  onDone: (productId: string, qty: number, reason: string) => void;
}) {
  const [productId, setProductId] = useState(stock[0]?.id ?? "");
  const [qty, setQty] = useState("");
  const [reason, setReason] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit() {
    setError(null);
    const q = Number(qty);
    if (!productId || !q || q <= 0) return setError("Mahsulot va musbat miqdor kiriting");
    if (!reason.trim()) return setError("Spisaniye sababini kiriting");
    setSaving(true);
    try {
      if (!config.useMock) {
        await inventoryApi.writeoff({ reason, items: [{ productId, qty: q }] });
      }
      onDone(productId, q, reason);
      setQty("");
      setReason("");
    } catch (e) {
      setError("Xato yuz berdi");
    } finally {
      setSaving(false);
    }
  }

  return (
    <NeuCard className="max-w-xl">
      <h3 className="mb-4 text-base font-semibold">Spisaniye (hisobdan chiqarish)</h3>
      <div className="space-y-4">
        <label className="block">
          <span className="mb-1.5 block text-xs text-muted">Mahsulot</span>
          <select value={productId} onChange={(e) => setProductId(e.target.value)} className="w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm outline-none focus:border-gold">
            {stock.map((p) => (
              <option key={p.id} value={p.id} className="bg-card">{p.name} ({unitLabel(p.unit)})</option>
            ))}
          </select>
        </label>
        <Input label="Miqdor" type="number" value={qty} onChange={(e) => setQty(e.target.value)} placeholder="0" />
        <Input label="Sabab" value={reason} onChange={(e) => setReason(e.target.value)} placeholder="Buzilgan / muddati o'tgan / ..." />
        {error && <p className="text-sm text-danger">{error}</p>}
        <Button variant="danger" onClick={submit} disabled={saving}>{saving ? "..." : "Hisobdan chiqarish"}</Button>
      </div>
    </NeuCard>
  );
}

// ───────────────────────── Harakatlar ─────────────────────────
function MovementsTab({ movements }: { movements: Movement[] }) {
  return (
    <NeuCard>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[640px] text-sm">
          <thead>
            <tr className="text-left text-xs text-muted">
              <th className="pb-3 font-medium">Sana</th>
              <th className="pb-3 font-medium">Mahsulot</th>
              <th className="pb-3 font-medium">Turi</th>
              <th className="pb-3 font-medium">Miqdor</th>
              <th className="pb-3 font-medium">Sabab / Yetkazuvchi</th>
            </tr>
          </thead>
          <tbody>
            {movements.map((m) => {
              const meta = movementTypeLabel(m.type);
              return (
                <tr key={m.id} className="border-t border-border">
                  <td className="py-3 text-muted">{displayDate(m.createdAt)} {displayTime(m.createdAt)}</td>
                  <td className="py-3 font-medium">{m.productName}</td>
                  <td className="py-3"><Badge tone={meta.tone}>{meta.label}</Badge></td>
                  <td className={m.qty >= 0 ? "py-3 text-success" : "py-3 text-danger"}>
                    {m.qty >= 0 ? "+" : ""}{m.qty} {unitLabel(m.unit)}
                  </td>
                  <td className="py-3 text-muted">{m.reason || m.supplier || "-"}</td>
                </tr>
              );
            })}
            {movements.length === 0 && (
              <tr><td colSpan={5} className="py-8 text-center text-muted">Harakatlar yo'q</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </NeuCard>
  );
}
