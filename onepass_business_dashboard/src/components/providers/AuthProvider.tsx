"use client";

import { api } from "@/lib/api";
import { config, TOKEN_KEY } from "@/lib/config";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

interface AuthContextValue {
  token: string | null;
  ready: boolean;
  sendOtp: (phone: string) => Promise<string | undefined>;
  verify: (phone: string, code: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setToken(window.localStorage.getItem(TOKEN_KEY));
    setReady(true);
  }, []);

  async function sendOtp(phone: string): Promise<string | undefined> {
    if (config.useMock) return "123456";
    const res = await api.post<{ devCode?: string }>("/auth/send-otp", { phone });
    return res.devCode;
  }

  async function verify(phone: string, code: string): Promise<void> {
    if (config.useMock) {
      const t = "mock-token";
      window.localStorage.setItem(TOKEN_KEY, t);
      setToken(t);
      return;
    }
    const res = await api.post<{ accessToken: string }>("/auth/verify-otp", { phone, code });
    window.localStorage.setItem(TOKEN_KEY, res.accessToken);
    setToken(res.accessToken);
  }

  function logout(): void {
    window.localStorage.removeItem(TOKEN_KEY);
    setToken(null);
  }

  return (
    <AuthContext.Provider value={{ token, ready, sendOtp, verify, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth AuthProvider ichida ishlatilishi kerak");
  return ctx;
}
