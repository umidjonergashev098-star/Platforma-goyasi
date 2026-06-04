"use client";

import { useAuth } from "@/components/providers/AuthProvider";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { config } from "@/lib/config";
import { ScanLine } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function PosLoginPage() {
  const { sendOtp, verify } = useAuth();
  const router = useRouter();
  const [step, setStep] = useState<"phone" | "otp">("phone");
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("");
  const [devCode, setDevCode] = useState<string | undefined>();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fullPhone = `+998${phone.replace(/\D/g, "")}`;
  const phoneValid = phone.replace(/\D/g, "").length === 9;

  async function handleSend() {
    setError(null);
    setLoading(true);
    try {
      setDevCode(await sendOtp(fullPhone));
      setStep("otp");
    } catch {
      setError("OTP yuborishda xato");
    } finally {
      setLoading(false);
    }
  }

  async function handleVerify() {
    setError(null);
    setLoading(true);
    try {
      await verify(fullPhone, code || devCode || "123456");
      router.replace("/pos");
    } catch {
      setError("Kod noto'g'ri");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid min-h-screen place-items-center px-4">
      <div className="w-full max-w-md">
        <div className="mb-8 flex flex-col items-center">
          <span className="gold-gradient mb-4 grid h-16 w-16 place-items-center rounded-2xl text-background shadow-gold">
            <ScanLine size={30} />
          </span>
          <h1 className="text-2xl font-bold">
            One<span className="text-gold">Pass</span> Kassa
          </h1>
          <p className="mt-1 text-sm text-muted">Kassir kirishi</p>
        </div>

        <div className="neu-card space-y-5 p-6">
          {step === "phone" ? (
            <>
              <div>
                <span className="mb-1.5 block text-xs text-muted">Telefon raqam</span>
                <div className="flex items-center gap-2 rounded-xl border border-border bg-surface px-4">
                  <span className="text-sm font-semibold text-gold">+998</span>
                  <input
                    autoFocus
                    inputMode="numeric"
                    placeholder="XX XXX XX XX"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-transparent py-3 text-sm outline-none placeholder:text-muted/60"
                  />
                </div>
              </div>
              <Button className="w-full" disabled={!phoneValid || loading} onClick={handleSend}>
                {loading ? "Yuborilmoqda..." : "SMS yuborish"}
              </Button>
            </>
          ) : (
            <>
              <Input
                label="SMS kod"
                autoFocus
                inputMode="numeric"
                maxLength={6}
                value={code}
                onChange={(e) => setCode(e.target.value)}
              />
              {(config.useMock || devCode) && (
                <p className="rounded-lg bg-gold/10 px-3 py-2 text-xs text-gold-light">
                  Demo — kod: <b>{devCode ?? "123456"}</b>
                </p>
              )}
              <Button className="w-full" disabled={loading} onClick={handleVerify}>
                {loading ? "Tekshirilmoqda..." : "Kirish"}
              </Button>
            </>
          )}
          {error && <p className="text-center text-xs text-danger">{error}</p>}
        </div>
      </div>
    </div>
  );
}
