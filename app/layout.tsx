import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ToastProvider } from "@/components/ui/toast";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "PCrypto Generator — Encrypted Database Passwords",
  description:
    "Generate encrypted database passwords using the PCrypto (Square / CBC) algorithm. Offline, deterministic, enterprise-grade.",
  keywords: [
    "PCrypto",
    "encryption",
    "Square cipher",
    "CBC",
    "spring.datasource.password",
  ],
  authors: [{ name: "PCrypto" }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrains.variable} dark`}
      suppressHydrationWarning
    >
      <body suppressHydrationWarning>
        <ToastProvider>{children}</ToastProvider>
      </body>
    </html>
  );
}
