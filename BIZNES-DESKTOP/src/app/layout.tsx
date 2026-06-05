import { AuthProvider } from "@/components/providers/AuthProvider";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "OnePass Biznes Dashboard",
  description: "OnePass Nasib — biznes egasi uchun boshqaruv paneli",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="uz">
      <body className="font-sans bg-background text-white antialiased">
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
