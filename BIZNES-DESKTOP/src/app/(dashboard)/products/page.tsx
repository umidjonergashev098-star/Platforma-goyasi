"use client";

import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Loading } from "@/components/ui/Loading";
import { NeuCard } from "@/components/ui/NeuCard";
import { PageHeader } from "@/components/ui/PageHeader";
import type { Product } from "@/data/mock";
import { config } from "@/lib/config";
import { businessApi, mock } from "@/lib/data";
import { sum } from "@/lib/format";
import { inventoryApi, inventoryMock, unitLabel } from "@/lib/inventory";
import { useApiData } from "@/lib/useApiData";
import { Plus, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";

const emptyForm = {
  name: "",
  price: "",
  costPrice: "",
  unit: "PIECE",
  category: "",
  barcode: "",
  sku: "",
  size: "",
  color: "",
  stock: "",
};

export default function ProductsPage() {
  const { data: cfg } = useApiData(() => inventoryApi.config(), inventoryMock.config);
  const { data, loading } = useApiData(() => businessApi.products(), mock.products);
  const [items, setItems] = useState<Product[]>([]);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ ...emptyForm });
  const [saving, setSaving] = useState(false);

  const units = cfg?.units ?? ["PIECE"];
  const showSizeColor = cfg?.features.sizeColor ?? false;

  useEffect(() => {
    if (data) setItems(data);
  }, [data]);
  useEffect(() => {
    if (cfg) setForm((f) => ({ ...f, unit: cfg.units[0] }));
  }, [cfg]);

  async function handleAdd() {
    if (!form.name || !form.price) return;
    setSaving(true);
    const payload = {
      name: form.name,
      price: Number(form.price),
      costPrice: form.costPrice ? Number(form.costPrice) : undefined,
      unit: form.unit,
      category: form.category || undefined,
      barcode: form.barcode || undefined,
      sku: form.sku || undefined,
      size: form.size || undefined,
      color: form.color || undefined,
      stock: form.stock ? Number(form.stock) : 0,
    };
    try {
      let id = `local-${Date.now()}`;
      if (!config.useMock) {
        const res = await businessApi.createProduct(payload);
        id = res.id;
      }
      setItems((prev) => [
        {
          id,
          name: payload.name,
          price: payload.price,
          category: payload.category ?? "-",
          barcode: payload.barcode ?? "",
          stock: payload.stock ?? 0,
          active: true,
        },
        ...prev,
      ]);
      setForm({ ...emptyForm, unit: units[0] });
      setOpen(false);
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    setItems((prev) => prev.filter((p) => p.id !== id));
    if (!config.useMock) {
      try {
        await businessApi.deleteProduct(id);
      } catch {
        /* ignore */
      }
    }
  }

  return (
    <>
      <PageHeader
        title="Mahsulotlar"
        subtitle="Kassa katalogi — mahsulot va xizmatlar"
        action={
          <Button onClick={() => setOpen(true)}>
            <Plus size={16} /> Mahsulot qo'shish
          </Button>
        }
      />

      {open && (
        <NeuCard className="mb-5">
          <h3 className="mb-4 text-base font-semibold">Yangi mahsulot {cfg && <span className="text-xs text-muted">({cfg.label})</span>}</h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Input label="Nomi" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            <Input label="Sotuv narxi (so'm)" type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
            <Input label="Tannarx (so'm)" type="number" value={form.costPrice} onChange={(e) => setForm({ ...form, costPrice: e.target.value })} />
            <label className="block">
              <span className="mb-1.5 block text-xs text-muted">O'lchov birligi</span>
              <select value={form.unit} onChange={(e) => setForm({ ...form, unit: e.target.value })} className="w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm outline-none focus:border-gold">
                {units.map((u) => (
                  <option key={u} value={u} className="bg-card">{unitLabel(u)}</option>
                ))}
              </select>
            </label>
            <Input label="Kategoriya" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} />
            <Input label="Shtrix-kod" value={form.barcode} onChange={(e) => setForm({ ...form, barcode: e.target.value })} />
            <Input label="Artikul (SKU)" value={form.sku} onChange={(e) => setForm({ ...form, sku: e.target.value })} />
            {showSizeColor && (
              <>
                <Input label="O'lcham" value={form.size} onChange={(e) => setForm({ ...form, size: e.target.value })} />
                <Input label="Rang" value={form.color} onChange={(e) => setForm({ ...form, color: e.target.value })} />
              </>
            )}
            <Input label={`Qoldiq (${unitLabel(form.unit)})`} type="number" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} />
          </div>
          <div className="mt-4 flex gap-3">
            <Button onClick={handleAdd} disabled={saving}>{saving ? "Saqlanmoqda..." : "Saqlash"}</Button>
            <Button variant="ghost" onClick={() => setOpen(false)}>Bekor qilish</Button>
          </div>
        </NeuCard>
      )}

      {loading ? (
        <Loading />
      ) : (
        <NeuCard>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] text-sm">
              <thead>
                <tr className="text-left text-xs text-muted">
                  <th className="pb-3 font-medium">Nomi</th>
                  <th className="pb-3 font-medium">Kategoriya</th>
                  <th className="pb-3 font-medium">Narx</th>
                  <th className="pb-3 font-medium">Shtrix-kod</th>
                  <th className="pb-3 font-medium">Qoldiq</th>
                  <th className="pb-3 font-medium">Holat</th>
                  <th className="pb-3 text-right font-medium">Amal</th>
                </tr>
              </thead>
              <tbody>
                {items.map((p) => (
                  <tr key={p.id} className="border-t border-border">
                    <td className="py-3 font-medium">{p.name}</td>
                    <td className="py-3 text-muted">{p.category}</td>
                    <td className="py-3">{sum(p.price)}</td>
                    <td className="py-3 text-muted">{p.barcode}</td>
                    <td className="py-3">
                      {p.stock === 0 ? <Badge tone="danger">Tugagan</Badge> : <span>{p.stock > 900 ? "∞" : p.stock}</span>}
                    </td>
                    <td className="py-3">
                      <Badge tone={p.active ? "success" : "muted"}>{p.active ? "Aktiv" : "Nofaol"}</Badge>
                    </td>
                    <td className="py-3 text-right">
                      <button onClick={() => handleDelete(p.id)} className="text-muted hover:text-danger" aria-label="O'chirish">
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
                {items.length === 0 && (
                  <tr><td colSpan={7} className="py-8 text-center text-muted">Hali mahsulot yo'q</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </NeuCard>
      )}
    </>
  );
}
