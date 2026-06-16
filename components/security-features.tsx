"use client";

import { motion } from "framer-motion";
import {
  CloudOff,
  DatabaseZap,
  Fingerprint,
  KeySquare,
  Layers,
  ShieldCheck,
} from "lucide-react";
import { SectionHeading } from "./section-heading";

const features = [
  {
    Icon: KeySquare,
    title: "CBC Encryption",
    desc: "Square block cipher in CBC mode with an all-zero IV and zero padding — block chaining diffuses every byte across the ciphertext.",
  },
  {
    Icon: ShieldCheck,
    title: "Enterprise Security",
    desc: "Mirrors the exact reference algorithm, validated bit-for-bit against the canonical implementation.",
  },
  {
    Icon: Fingerprint,
    title: "Deterministic Output",
    desc: "Same input, same key, same result — every time. Reproducible across the Python, Java, and this browser port.",
  },
  {
    Icon: DatabaseZap,
    title: "Drop-in Compatibility",
    desc: "Output slots directly into spring.datasource.password and is decrypted transparently by your application at startup.",
  },
  {
    Icon: CloudOff,
    title: "Offline Processing",
    desc: "All encryption runs in your browser via pure JavaScript. No network calls, no servers, no third-party dependencies at runtime.",
  },
  {
    Icon: Layers,
    title: "No Data Storage",
    desc: "Passwords and outputs live only in volatile memory for the session. Nothing is logged, persisted, or transmitted anywhere.",
  },
];

export function SecurityFeatures() {
  return (
    <section className="relative scroll-mt-24 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Security features"
          title="Built for the security operations center"
          description="Engineered to the standard you'd expect inside a financial institution — auditable, deterministic, and entirely client-side."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: i * 0.06 }}
              className="glass group relative overflow-hidden p-6 transition hover:border-neon-400/40 hover:shadow-glow"
            >
              <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-neon-500/5 blur-2xl transition group-hover:bg-neon-500/15" />
              <div className="relative grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-neon-500/20 to-emerald-500/15 text-neon-200 ring-1 ring-white/10 transition group-hover:from-neon-500/40">
                <f.Icon className="h-6 w-6" />
              </div>
              <h3 className="relative mt-5 text-lg font-semibold text-slate-100">{f.title}</h3>
              <p className="relative mt-2 text-sm leading-relaxed text-slate-400">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
