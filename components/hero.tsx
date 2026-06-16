"use client";

import { motion } from "framer-motion";
import { ArrowRight, BookOpen } from "lucide-react";
import { CryptoBackground } from "./ui/crypto-background";
import { HeroGenerator } from "./hero-generator";

const stats = [
  { label: "Cipher", value: "Square" },
  { label: "Mode", value: "CBC" },
  { label: "Block", value: "128-bit" },
  { label: "Output", value: "PCrypto Hex" },
];

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-16">
      <CryptoBackground />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr]">
        {/* Left — copy */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="section-eyebrow"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Offline · Deterministic · Client-side
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="mt-6 text-balance text-5xl font-extrabold leading-[1.05] tracking-tight text-slate-50 sm:text-6xl lg:text-7xl"
          >
            <span className="text-gradient">PCrypto</span> Generator
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-slate-400"
          >
            Generate encrypted database passwords using the PCrypto algorithm — the Square block
            cipher in CBC mode. Drop the result straight into{" "}
            <code className="rounded-md bg-white/5 px-1.5 py-0.5 font-mono text-sm text-neon-200">
              spring.datasource.password
            </code>
            .
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a href="#how-it-works" className="btn btn-secondary px-6 py-3 text-base">
              <BookOpen className="h-5 w-5" />
              Learn More
              <ArrowRight className="h-4 w-4" />
            </a>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24 }}
            className="mt-12 grid max-w-lg grid-cols-2 gap-3 sm:grid-cols-4"
          >
            {stats.map((s) => (
              <div key={s.label} className="glass px-4 py-3">
                <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">
                  {s.label}
                </dt>
                <dd className="mt-1 font-mono text-sm font-semibold text-neon-200">{s.value}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* Right — live generator on the landing screen */}
        <div className="flex justify-center lg:justify-end">
          <HeroGenerator />
        </div>
      </div>
    </section>
  );
}
