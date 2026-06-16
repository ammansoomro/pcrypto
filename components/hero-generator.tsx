"use client";

import { motion } from "framer-motion";
import { Check, Copy, Dice5, Eye, EyeOff, Lock, Sparkles } from "lucide-react";
import { useMemo, useState } from "react";
import { encrypt, KAT, splitPcrypto } from "@/lib/pcrypto";
import { randomPassword, strength } from "@/lib/password";
import { useToast } from "./ui/toast";

/** Compact, live-encrypting generator card for the landing screen. */
export function HeroGenerator() {
  const { toast } = useToast();
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [copied, setCopied] = useState(false);

  const output = useMemo(() => (password ? encrypt(password) : ""), [password]);
  const st = useMemo(() => strength(password), [password]);
  const split = output ? splitPcrypto(output) : null;

  const onCopy = async () => {
    if (!output) return;
    try {
      await navigator.clipboard.writeText(output);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
      toast("Copied to clipboard", "success");
    } catch {
      toast("Clipboard unavailable", "error");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
      className="glass-strong relative w-full max-w-md p-6 sm:p-7"
    >
      <div className="mb-4 flex items-center justify-between">
        <span className="inline-flex items-center gap-2 text-sm font-semibold text-slate-200">
          <Lock className="h-4 w-4 text-neon-300" />
          Encrypt a password
        </span>
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-emerald-300">
          Live
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
        </span>
      </div>

      {/* Input */}
      <div className="relative">
        <input
          type={show ? "text" : "password"}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Type a password…"
          spellCheck={false}
          autoComplete="off"
          className="input-field pr-11"
        />
        <button
          onClick={() => setShow((s) => !s)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 transition hover:text-neon-200"
          aria-label={show ? "Hide password" : "Show password"}
        >
          {show ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
        </button>
      </div>

      {/* Strength */}
      <div className="mt-2.5 flex items-center gap-3">
        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
          <motion.div
            className="h-full rounded-full"
            style={{ backgroundColor: st.color }}
            animate={{ width: `${st.percent}%` }}
            transition={{ type: "spring", stiffness: 200, damping: 26 }}
          />
        </div>
        <span className="w-20 text-right font-mono text-xs font-semibold" style={{ color: st.color }}>
          {st.label}
        </span>
      </div>

      {/* Output */}
      <div className="mt-5 rounded-xl border border-white/10 bg-base-950/80 font-mono text-sm">
        <div className="flex items-center justify-between border-b border-white/5 px-3.5 py-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-600">
            pcrypto · output
          </span>
          {output && (
            <button
              onClick={onCopy}
              className="flex items-center gap-1 text-[11px] text-slate-400 transition hover:text-neon-200"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? "Copied" : "Copy"}
            </button>
          )}
        </div>
        <div className="min-h-[56px] break-all px-3.5 py-3 leading-relaxed">
          {split ? (
            <span>
              <span className="text-neon-300">{split.length}</span>
              <span className="text-emerald-300">{split.cipher}</span>
            </span>
          ) : (
            <span className="text-slate-600">// output encrypts as you type</span>
          )}
        </div>
      </div>

      {/* Quick actions */}
      <div className="mt-4 flex items-center gap-2">
        <button onClick={() => setPassword(KAT.input)} className="btn btn-secondary flex-1 py-2 text-xs">
          <Sparkles className="h-3.5 w-3.5" />
          Sample
        </button>
        <button
          onClick={() => {
            setPassword(randomPassword(20));
            setShow(true);
          }}
          className="btn btn-secondary flex-1 py-2 text-xs"
        >
          <Dice5 className="h-3.5 w-3.5" />
          Random
        </button>
        <a href="#generator" className="btn btn-primary flex-1 py-2 text-xs">
          Full tool
        </a>
      </div>
    </motion.div>
  );
}
