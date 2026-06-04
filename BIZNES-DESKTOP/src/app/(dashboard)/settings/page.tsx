import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { NeuCard } from "@/components/ui/NeuCard";
import { PageHeader } from "@/components/ui/PageHeader";
import { businessProfile } from "@/data/mock";
import { Building2, Globe, ShieldCheck } from "lucide-react";

export default function SettingsPage() {
  return (
    <>
      <PageHeader title="Sozlamalar" subtitle="Biznes profili va panel sozlamalari" />

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <NeuCard>
          <div className="mb-4 flex items-center gap-2">
            <Building2 size={18} className="text-gold" />
            <h2 className="text-lg font-semibold">Biznes ma'lumotlari</h2>
          </div>
          <dl className="space-y-3 text-sm">
            <Row label="Nomi" value={businessProfile.name} />
            <Row label="Kategoriya" value={businessProfile.category} />
            <Row label="Manzil" value={businessProfile.address} />
          </dl>
          <Button variant="outline" className="mt-5">
            Ma'lumotlarni tahrirlash
          </Button>
        </NeuCard>

        <NeuCard>
          <div className="mb-4 flex items-center gap-2">
            <ShieldCheck size={18} className="text-gold" />
            <h2 className="text-lg font-semibold">Tarif</h2>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xl font-bold text-gold">{businessProfile.plan}</div>
              <div className="text-xs text-muted">12.06.2026 gacha amal qiladi</div>
            </div>
            <Badge tone="success">Aktiv</Badge>
          </div>
          <Button className="mt-5">Tarifni yangilash</Button>
        </NeuCard>

        <NeuCard>
          <div className="mb-4 flex items-center gap-2">
            <Globe size={18} className="text-gold" />
            <h2 className="text-lg font-semibold">Til</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {["O'zbekcha (lotin)", "Ўзбекча (кирилл)", "Русский", "English"].map((l, i) => (
              <button
                key={l}
                className={
                  i === 0
                    ? "gold-gradient rounded-xl px-4 py-2 text-sm font-semibold text-background"
                    : "rounded-xl border border-border px-4 py-2 text-sm text-muted hover:text-white"
                }
              >
                {l}
              </button>
            ))}
          </div>
        </NeuCard>

        <NeuCard className="text-xs leading-relaxed text-muted">
          <h2 className="mb-3 text-lg font-semibold text-white">Huquqiy</h2>
          <p>OOO ONEPASS NASIB</p>
          <p>INN: 312748513</p>
          <p>Farg'ona sh., Qirguli mfy, Yangi Asr ko'chasi 138a, 2-xonadon</p>
          <p className="mt-3">Panel versiyasi: v1.0.0</p>
        </NeuCard>
      </div>
    </>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-4 border-b border-border pb-2">
      <dt className="text-muted">{label}</dt>
      <dd className="text-right">{value}</dd>
    </div>
  );
}
