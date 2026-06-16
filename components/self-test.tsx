"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, CircleDashed, Play, XCircle } from "lucide-react";
import { useState } from "react";
import { KAT, selftest } from "@/lib/pcrypto";
import { SectionHeading } from "./section-heading";

type Result = { ok: boolean; got: string; expected: string } | null;

export function SelfTest() {
  const [result, setResult] = useState<Result>(null);
  const [running, setRunning] = useState(false);

  const run = () => {
    setRunning(true);
    setResult(null);
    setTimeout(() => {
      setResult(selftest());
      setRunning(false);
    }, 550);
  };

  return (
    <section id="self-test" className="relative scroll-mt-24 border-y border-white/5 bg-base-900/40 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Validation"
          title="Known-answer self-test"
          description="Verify this browser port against the canonical reference vector — the same check run by the Python and Java implementations."
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="glass-strong mx-auto mt-12 max-w-2xl overflow-hidden p-8"
        >
          <div className="grid gap-4">
            <Row label="Input" value={KAT.input} />
            <Row label="Expected Output" value={KAT.expected} accent="emerald" />
            <Row
              label="Actual Output"
              value={result ? result.got : running ? "running…" : "—"}
              accent={result ? (result.ok ? "emerald" : "red") : "muted"}
            />
          </div>

          <div className="mt-8 flex flex-col items-center gap-6 sm:flex-row sm:justify-between">
            <button onClick={run} disabled={running} className="btn btn-primary px-6 py-3">
              <Play className="h-4 w-4" />
              {running ? "Running…" : "Run Self-Test"}
            </button>

            <AnimatePresence mode="wait">
              {running ? (
                <motion.div
                  key="run"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="flex items-center gap-2 text-slate-400"
                >
                  <CircleDashed className="h-6 w-6 animate-spin" />
                  <span className="font-mono text-sm">Verifying vector…</span>
                </motion.div>
              ) : result ? (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.85 }}
                  className={`flex items-center gap-2.5 rounded-2xl border px-5 py-2.5 font-bold ${
                    result.ok
                      ? "border-emerald-400/40 bg-emerald-500/15 text-emerald-300 shadow-glow-emerald"
                      : "border-red-400/40 bg-red-500/15 text-red-300"
                  }`}
                >
                  {result.ok ? <CheckCircle2 className="h-6 w-6" /> : <XCircle className="h-6 w-6" />}
                  {result.ok ? "PASS" : "FAIL"}
                </motion.div>
              ) : (
                <span className="font-mono text-sm text-slate-600">Awaiting run</span>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Row({
  label,
  value,
  accent = "neon",
}: {
  label: string;
  value: string;
  accent?: "neon" | "emerald" | "red" | "muted";
}) {
  const color = {
    neon: "text-neon-200",
    emerald: "text-emerald-300",
    red: "text-red-300",
    muted: "text-slate-500",
  }[accent];
  return (
    <div className="rounded-xl border border-white/5 bg-base-950/60 p-4">
      <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">{label}</p>
      <p className={`mt-1.5 break-all font-mono text-sm ${color}`}>{value}</p>
    </div>
  );
}
