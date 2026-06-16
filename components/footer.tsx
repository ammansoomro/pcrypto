"use client";

import { ShieldCheck, CloudOff, Lock } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative border-t border-white/5 bg-base-950/60">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row">
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5">
              <div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-neon-500 to-emerald-500 shadow-glow">
                <ShieldCheck className="h-5 w-5 text-white" />
              </div>
              <p className="text-sm font-bold text-slate-100">
                <span className="text-gradient">PCrypto</span> Generator
              </p>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-500">
              Generate encrypted database passwords using the PCrypto (Square / CBC) algorithm —
              a faithful, fully client-side implementation.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <span className="chip">
              <CloudOff className="h-3.5 w-3.5 text-emerald-400" /> 100% offline
            </span>
            <span className="chip">
              <Lock className="h-3.5 w-3.5 text-neon-300" /> No data stored
            </span>
            <span className="chip">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" /> Deterministic
            </span>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-6 text-sm text-slate-600 sm:flex-row">
          <p>© 2026 PCrypto · Internal security tooling.</p>
          <p className="font-mono text-xs">
            Square cipher · CBC · zero IV · zero padding
          </p>
        </div>
      </div>
    </footer>
  );
}
