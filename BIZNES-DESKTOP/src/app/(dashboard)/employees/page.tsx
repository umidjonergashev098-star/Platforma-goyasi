"use client";

import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Loading } from "@/components/ui/Loading";
import { NeuCard } from "@/components/ui/NeuCard";
import { PageHeader } from "@/components/ui/PageHeader";
import { config } from "@/lib/config";
import { businessApi, mock, roleLabel } from "@/lib/data";
import { useApiData } from "@/lib/useApiData";
import { Plus, UserCog } from "lucide-react";
import { useEffect, useState } from "react";

interface Row {
  id: string;
  name: string;
  phone: string;
  role: string;
  active: boolean;
}

const ROLE_OPTIONS = [
  { label: "Kassir", value: "CASHIER" },
  { label: "Menejer", value: "MANAGER" },
  { label: "Buxgalter", value: "ACCOUNTANT" },
  { label: "Narxlovchi", value: "PRICER" },
];

export default function EmployeesPage() {
  const { data, loading } = useApiData(() => businessApi.employees(), mock.employees);
  const [items, setItems] = useState<Row[]>([]);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", role: "CASHIER" });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (data) setItems(data.map((e) => ({ ...e, role: String(e.role) })));
  }, [data]);

  async function handleAdd() {
    if (!form.name || form.phone.replace(/\D/g, "").length < 9) return;
    setSaving(true);
    const phone = `+998${form.phone.replace(/\D/g, "").slice(-9)}`;
    try {
      let id = `local-${Date.now()}`;
      if (!config.useMock) {
        const res = await businessApi.createEmployee({ name: form.name, phone, role: form.role });
        id = res.id;
      }
      setItems((prev) => [{ id, name: form.name, phone, role: form.role, active: true }, ...prev]);
      setForm({ name: "", phone: "", role: "CASHIER" });
      setOpen(false);
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      <PageHeader
        title="Xodimlar"
        subtitle="Xodim akkauntlari va huquqlari (RBAC)"
        action={
          <Button onClick={() => setOpen(true)}>
            <Plus size={16} /> Yangi xodim
          </Button>
        }
      />

      {open && (
        <NeuCard className="mb-5">
          <h3 className="mb-4 text-base font-semibold">Yangi xodim</h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <Input label="Ism familiya" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            <Input label="Telefon (+998)" placeholder="90 123 45 67" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            <label className="block">
              <span className="mb-1.5 block text-xs text-muted">Rol</span>
              <select
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
                className="w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm outline-none focus:border-gold"
              >
                {ROLE_OPTIONS.map((r) => (
                  <option key={r.value} value={r.value} className="bg-card">
                    {r.label}
                  </option>
                ))}
              </select>
            </label>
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
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {items.map((e) => (
            <NeuCard key={e.id}>
              <div className="flex items-center gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-full bg-gold/15 text-gold">
                  <UserCog size={20} />
                </div>
                <div className="min-w-0">
                  <div className="truncate font-semibold">{e.name}</div>
                  <div className="text-xs text-muted">{e.phone}</div>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between">
                <Badge tone="info">{roleLabel(e.role)}</Badge>
                <Badge tone={e.active ? "success" : "muted"}>{e.active ? "Aktiv" : "Bloklangan"}</Badge>
              </div>
            </NeuCard>
          ))}
        </div>
      )}
    </>
  );
}
