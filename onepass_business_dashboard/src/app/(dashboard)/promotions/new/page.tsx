"use client";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { NeuCard } from "@/components/ui/NeuCard";
import { PageHeader } from "@/components/ui/PageHeader";
import { config } from "@/lib/config";
import { businessApi } from "@/lib/data";
import { CheckCircle2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

const TYPES = [
  { label: "Chegirma", value: "DISCOUNT" },
  { label: "Sovg'a", value: "GIFT" },
  { label: "Cashback", value: "CASHBACK" },
  { label: "Bonus xizmat", value: "BONUS" },
];
const AUDIENCES = ["Barchasi", "VIP", "Yangi", "Segment"];

export default function NewPromotionPage() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [type, setType] = useState(TYPES[0].value);
  const [discount, setDiscount] = useState("");
  const [audience, setAudience] = useState(AUDIENCES[0]);
  const [description, setDescription] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [done, setDone] = useState(false);

  function validate(): string | null {
    if (title.trim().length < 3) return "Aksiya nomini kiriting";
    if (/tekin|bepul|free|100%/i.test(title)) return "Nomda 'tekin/bepul/100%' iborasi taqiqlangan";
    const d = Number(discount);
    if (!d || d < 1 || d > 70) return "Chegirma 1% – 70% oralig'ida bo'lishi kerak";
    if (description.trim().length < 5) return "Tavsif majburiy (mijozga ko'rinadi)";
    return null;
  }

  async function handleSubmit() {
    const err = validate();
    if (err) {
      setError(err);
      return;
    }
    setError(null);
    setSaving(true);
    try {
      if (!config.useMock) {
        await businessApi.createPromotion({
          title,
          type,
          discountPct: Number(discount),
          description,
        });
      }
      setDone(true);
    } catch (e) {
      setError("Yuborishda xato yuz berdi. Backend ishlayaptimi?");
    } finally {
      setSaving(false);
    }
  }

  if (done) {
    return (
      <div className="grid place-items-center py-20">
        <NeuCard className="max-w-md text-center">
          <CheckCircle2 className="mx-auto text-success" size={56} />
          <h2 className="mt-4 text-xl font-bold">Marketingga yuborildi!</h2>
          <p className="mt-2 text-sm text-muted">
            Aksiyangiz marketing bo'limi tasdig'ini kutmoqda. Tasdiqlangach faollashadi.
          </p>
          <Button className="mt-6 w-full" onClick={() => router.push("/promotions")}>
            Aksiyalarga qaytish
          </Button>
        </NeuCard>
      </div>
    );
  }

  return (
    <>
      <PageHeader title="Yangi aksiya" subtitle="Marketing tasdig'iga yuboriladi" />

      <NeuCard className="max-w-2xl space-y-5">
        <Input
          label="Aksiya nomi"
          placeholder="Masalan: Nonushta menyusiga chegirma"
          maxLength={80}
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="mb-1.5 block text-xs text-muted">Aksiya turi</span>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm outline-none focus:border-gold"
            >
              {TYPES.map((t) => (
                <option key={t.value} value={t.value} className="bg-card">
                  {t.label}
                </option>
              ))}
            </select>
          </label>

          <Input
            label="Chegirma foizi (1–70%)"
            type="number"
            placeholder="20"
            value={discount}
            onChange={(e) => setDiscount(e.target.value)}
          />
        </div>

        <label className="block">
          <span className="mb-1.5 block text-xs text-muted">Auditoriya</span>
          <select
            value={audience}
            onChange={(e) => setAudience(e.target.value)}
            className="w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm outline-none focus:border-gold"
          >
            {AUDIENCES.map((a) => (
              <option key={a} value={a} className="bg-card">
                {a}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="mb-1.5 block text-xs text-muted">Tavsif (mijozga ko'rinadi)</span>
          <textarea
            rows={4}
            maxLength={500}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Aksiya shartlari..."
            className="w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm outline-none focus:border-gold placeholder:text-muted/60"
          />
        </label>

        {error && <p className="text-sm text-danger">{error}</p>}

        <div className="flex gap-3">
          <Button onClick={handleSubmit} disabled={saving}>
            {saving ? "Yuborilmoqda..." : "Marketingga yuborish"}
          </Button>
          <Button variant="ghost" onClick={() => router.push("/promotions")}>
            Bekor qilish
          </Button>
        </div>
      </NeuCard>
    </>
  );
}
