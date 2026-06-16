"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Binary,
  Boxes,
  FileKey2,
  Hash,
  KeySquare,
  ShieldCheck,
  Type,
} from "lucide-react";
import { SectionHeading } from "./section-heading";

const steps = [
  { Icon: Type, title: "Plain Password", note: "UTF-8 string input" },
  { Icon: Binary, title: "UTF-8 Encoding", note: "string → byte array" },
  { Icon: Boxes, title: "Zero Padding", note: "pad to 16-byte blocks" },
  { Icon: KeySquare, title: "CBC Encryption", note: "zero IV · block chaining" },
  { Icon: FileKey2, title: "Square Cipher", note: "8 rounds · Te / Se" },
  { Icon: Hash, title: "Hex Encoding", note: "bytes → lowercase hex" },
  { Icon: ShieldCheck, title: "PCrypto Output", note: "length prefix + cipher" },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="relative scroll-mt-24 border-y border-white/5 bg-base-900/40 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="How it works"
          title="The PCrypto encryption pipeline"
          description="A faithful port of the reference PCrypto.encrypt(…). Each stage maps directly to the implementation that runs at application startup."
        />

        <div className="mt-14 flex flex-wrap items-stretch justify-center gap-3">
          {steps.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className="flex items-center gap-3"
            >
              <div className="glass group w-40 p-4 transition hover:border-neon-400/40 hover:shadow-glow">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-neon-500/20 to-emerald-500/20 text-neon-200 transition group-hover:from-neon-500/40 group-hover:to-emerald-500/30">
                  <s.Icon className="h-5 w-5" />
                </div>
                <p className="mt-3 text-sm font-semibold text-slate-100">{s.title}</p>
                <p className="mt-1 font-mono text-[11px] text-slate-500">{s.note}</p>
              </div>
              {i < steps.length - 1 && (
                <ArrowRight className="hidden h-5 w-5 shrink-0 text-neon-400/50 lg:block" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
