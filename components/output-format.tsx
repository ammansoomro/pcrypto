"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { SectionHeading } from "./section-heading";

const EXAMPLE = "0000000c19cc433c308d14d899e02920de18437a";
const PREFIX = EXAMPLE.slice(0, 8);
const CIPHER = EXAMPLE.slice(8);

export function OutputFormat() {
  const [hover, setHover] = useState<"prefix" | "cipher" | null>(null);

  return (
    <section id="format" className="relative scroll-mt-24 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Output format"
          title="Anatomy of a PCrypto value"
          description="Every output is two concatenated parts. Hover the segments below to see exactly what each region encodes."
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="glass-strong mx-auto mt-12 max-w-4xl p-8 sm:p-12"
        >
          <div className="break-all text-center font-mono text-2xl leading-relaxed sm:text-3xl">
            <span
              onMouseEnter={() => setHover("prefix")}
              onMouseLeave={() => setHover(null)}
              className={`cursor-help rounded-md px-1 transition-all ${
                hover === "prefix"
                  ? "bg-neon-500/25 text-neon-200 shadow-glow"
                  : "text-neon-300/90"
              }`}
            >
              {PREFIX}
            </span>
            <span
              onMouseEnter={() => setHover("cipher")}
              onMouseLeave={() => setHover(null)}
              className={`cursor-help rounded-md px-1 transition-all ${
                hover === "cipher"
                  ? "bg-emerald-500/25 text-emerald-200 shadow-glow-emerald"
                  : "text-emerald-300/90"
              }`}
            >
              {CIPHER}
            </span>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            <Segment
              active={hover === "prefix"}
              onHover={() => setHover("prefix")}
              onLeave={() => setHover(null)}
              color="neon"
              code={PREFIX}
              title="Length Prefix"
              desc="First 8 hex characters — the original plaintext byte-length, big-endian."
              detail={`0x${PREFIX} = ${parseInt(PREFIX, 16)} bytes`}
            />
            <Segment
              active={hover === "cipher"}
              onHover={() => setHover("cipher")}
              onLeave={() => setHover(null)}
              color="emerald"
              code={CIPHER}
              title="Encrypted Ciphertext"
              desc="Remaining characters — the Square/CBC-encrypted, zero-padded password bytes as hex."
              detail={`${CIPHER.length} hex chars = ${CIPHER.length / 2} bytes = ${
                CIPHER.length / 32
              } block(s)`}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Segment({
  active,
  onHover,
  onLeave,
  color,
  code,
  title,
  desc,
  detail,
}: {
  active: boolean;
  onHover: () => void;
  onLeave: () => void;
  color: "neon" | "emerald";
  code: string;
  title: string;
  desc: string;
  detail: string;
}) {
  const ring =
    color === "neon"
      ? "border-neon-400/50 shadow-glow"
      : "border-emerald-400/50 shadow-glow-emerald";
  const dot = color === "neon" ? "bg-neon-400" : "bg-emerald-400";
  return (
    <div
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      className={`rounded-2xl border bg-white/[0.02] p-5 transition-all ${
        active ? ring : "border-white/10"
      }`}
    >
      <div className="flex items-center gap-2">
        <span className={`h-2.5 w-2.5 rounded-full ${dot}`} />
        <h4 className="text-sm font-semibold text-slate-100">{title}</h4>
      </div>
      <p className="mt-2 break-all font-mono text-xs text-slate-500">{code}</p>
      <p className="mt-3 text-sm leading-relaxed text-slate-400">{desc}</p>
      <p className="mt-3 inline-block rounded-lg bg-white/5 px-3 py-1.5 font-mono text-xs text-slate-300">
        {detail}
      </p>
    </div>
  );
}
