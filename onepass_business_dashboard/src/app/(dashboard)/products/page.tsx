"use client";

import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Loading } from "@/components/ui/Loading";
import { NeuCard } from "@/components/ui/NeuCard";
import { PageHeader } from "@/components/ui/PageHeader";
import { config } from "@/lib/config";
import { businessApi, mock } from "@/lib/data";
import type { Product } from "@/data/mock";
import { sum } from "@/lib/format";
import { useApiData } from "@/lib/useApiData";
import { Plus, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";

export default function ProductsPage() {
  const { data, loading } = useApiData(() => businessApi.products(), mock.products);
  const [items, setItems] = useState<Product[]>([]);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: "", price: "", category: "", barcode: "", stock: "" });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (data) setItems(data);
  }, [data]);

  async function handleAdd() {
    if (!form.name || !form.price) return;
    setSaving(true);
    const payload = {
      name: form.name,
      price: Number(form.price),
      category: form.category || undefined,
      barcode: form.barcode || undefined,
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
      setForm({ name: "", price: "", category: "", barcode: "", stock: "" });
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
          <h3 className="mb-4 text-base font-semibold">Yangi mahsulot</h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Input label="Nomi" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            <Input label="Narx (so'm)" type="number" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
            <Input label="Kategoriya" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} />
            <Input label="Shtrix-kod" value={form.barcode} onChange={(e) => setForm({ ...form, barcode: e.target.value })} />
            <Input label="Qoldiq" type="number" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} />
          </div>
          <div className="mt-4 flex gap-3">
            <Button onClick={handleAdd} disabled={saving}>
              {saving ? "Saqlanmoqda..." : "Saqlash"}
            </Button>
            <Button variant="ghost" onClick={() => setOpen(false)}>
              Bekor qilish
            </Button>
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
                  <tr>
                    <td colSpan={7} className="py-8 text-center text-muted">
                      Hali mahsulot yo'q
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </NeuCard>
      )}
    </>
  );
}
