"use client";

import { useAuth } from "@/components/providers/AuthProvider";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { config } from "@/lib/config";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function LoginPage() {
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

  async function handleSendOtp() {
    setError(null);
    setLoading(true);
    try {
      const dc = await sendOtp(fullPhone);
      setDevCode(dc);
      setStep("otp");
    } catch (e) {
      setError("OTP yuborishda xato. Backend ishlayaptimi?");
    } finally {
      setLoading(false);
    }
  }

  async function handleVerify() {
    setError(null);
    setLoading(true);
    try {
      await verify(fullPhone, code || devCode || "123456");
      router.replace("/dashboard");
    } catch (e) {
      setError("Kod noto'g'ri yoki muddati o'tgan");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid min-h-screen place-items-center px-4">
      <div className="w-full max-w-md">
        <div className="mb-8 flex flex-col items-center">
          <span className="gold-gradient mb-4 grid h-16 w-16 place-items-center rounded-2xl text-3xl font-black text-background shadow-gold">
            1
          </span>
          <h1 className="text-2xl font-bold">
            One<span className="text-gold">Pass</span> Biznes
          </h1>
          <p className="mt-1 text-sm text-muted">Boshqaruv paneliga kirish</p>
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
              <Button className="w-full" disabled={!phoneValid || loading} onClick={handleSendOtp}>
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
                placeholder="6 xonali kod"
                value={code}
                onChange={(e) => setCode(e.target.value)}
              />
              {config.useMock || devCode ? (
                <p className="rounded-lg bg-gold/10 px-3 py-2 text-xs text-gold-light">
                  Demo rejim — kod: <b>{devCode ?? "123456"}</b>
                </p>
              ) : null}
              <Button className="w-full" disabled={loading} onClick={handleVerify}>
                {loading ? "Tekshirilmoqda..." : "Kirish"}
              </Button>
              <button
                onClick={() => setStep("phone")}
                className="w-full text-center text-xs text-muted hover:text-white"
              >
                Raqamni o'zgartirish
              </button>
            </>
          )}

          {error && <p className="text-center text-xs text-danger">{error}</p>}
        </div>
      </div>
    </div>
  );
}
