"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Terminal } from "lucide-react";
import { useEffect, useState } from "react";

const links = [
  { label: "Generator", href: "#generator" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Format", href: "#format" },
  { label: "Integration", href: "#integration" },
  { label: "Self-test", href: "#self-test" },
  { label: "Docs", href: "#docs" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "py-2" : "py-4"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6">
        <div
          className={`flex items-center gap-2.5 rounded-2xl px-3 py-2 transition-all ${
            scrolled ? "glass-strong" : ""
          }`}
        >
          <div className="relative grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-neon-500 to-emerald-500 shadow-glow">
            <ShieldCheck className="h-5 w-5 text-white" />
          </div>
          <div className="leading-tight">
            <p className="text-sm font-bold tracking-tight text-slate-100">
              <span className="text-gradient">PCrypto</span>
            </p>
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
              Encryption Suite
            </p>
          </div>
        </div>

        <nav
          className={`hidden items-center gap-1 rounded-2xl px-2 py-1.5 lg:flex ${
            scrolled ? "glass-strong" : "glass"
          }`}
        >
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-xl px-3 py-1.5 text-sm font-medium text-slate-400 transition hover:bg-white/5 hover:text-slate-100"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className={`flex items-center gap-2 rounded-2xl p-1.5 ${scrolled ? "glass-strong" : "glass"}`}>
          <a href="#generator" className="btn btn-primary px-4 py-2">
            <Terminal className="h-4 w-4" />
            Launch
          </a>
        </div>
      </div>
    </motion.header>
  );
}
