"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  Copy,
  Dice5,
  Download,
  Eraser,
  Eye,
  EyeOff,
  History,
  Lock,
  RotateCcw,
  Sparkles,
  Trash2,
  Activity,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { encrypt, KAT, splitPcrypto } from "@/lib/pcrypto";
import { randomPassword, strength } from "@/lib/password";
import { useToast } from "./ui/toast";
import { SectionHeading } from "./section-heading";

interface HistoryItem {
  id: number;
  output: string;
  length: number;
  at: string;
}

let histId = 0;

export function Generator() {
  const { toast } = useToast();
  const [password, setPassword] = useState("");
  const [output, setOutput] = useState("");
  const [show, setShow] = useState(false);
  const [copied, setCopied] = useState(false);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const lastCommitted = useRef<string>("");

  const st = useMemo(() => strength(password), [password]);
  const byteLength = useMemo(
    () => (output ? parseInt(output.slice(0, 8), 16) : new TextEncoder().encode(password).length),
    [output, password],
  );

  // Live encryption: the output tracks the input on every keystroke.
  useEffect(() => {
    setOutput(password ? encrypt(password) : "");
  }, [password]);

  // Commit to session history on a short debounce so typing doesn't spam
  // an entry per keystroke — only once input settles.
  useEffect(() => {
    if (!password) return;
    const value = password;
    const t = setTimeout(() => {
      const result = encrypt(value);
      if (result === lastCommitted.current) return;
      lastCommitted.current = result;
      setHistory((prev) =>
        [
          {
            id: ++histId,
            output: result,
            length: new TextEncoder().encode(value).length,
            at: new Date().toLocaleTimeString(),
          },
          ...prev.filter((h) => h.output !== result),
        ].slice(0, 8),
      );
    }, 700);
    return () => clearTimeout(t);
  }, [password]);

  const onCopy = useCallback(
    async (text: string, msg = "Copied to clipboard") => {
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 1600);
        toast(msg, "success");
      } catch {
        toast("Clipboard unavailable", "error");
      }
    },
    [toast],
  );

  const onSample = useCallback(() => {
    setPassword(KAT.input);
    setShow(true);
    toast("Sample loaded", "info");
  }, [toast]);

  const onRandom = useCallback(() => {
    setPassword(randomPassword(20));
    setShow(true);
    toast("Random password generated", "success");
  }, [toast]);

  const onReset = useCallback(() => {
    setPassword("");
    setOutput("");
    setShow(false);
    lastCommitted.current = "";
    inputRef.current?.focus();
    toast("Reset", "info");
  }, [toast]);

  const onExport = useCallback(() => {
    if (!output) return;
    const blob = new Blob(
      [
        `# PCrypto encrypted value\n# Original length: ${byteLength} bytes\n\nspring.datasource.password=${output}\n`,
      ],
      { type: "text/plain" },
    );
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "pcrypto-password.properties";
    a.click();
    URL.revokeObjectURL(url);
    toast("Exported .properties file", "success");
  }, [output, byteLength]);

  // keyboard shortcuts: Ctrl/Cmd+K copy, Esc reset
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const meta = e.ctrlKey || e.metaKey;
      if (meta && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onCopy(output);
      } else if (e.key === "Escape") {
        onReset();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [output, onCopy, onReset]);

  const split = output ? splitPcrypto(output) : null;

  const meta = [
    { label: "Original Length", value: `${byteLength} bytes`, mono: true },
    { label: "Output Format", value: "PCrypto Hex", mono: false },
    { label: "Algorithm", value: "Square CBC", mono: false },
    {
      label: "Status",
      value: output ? "Valid" : "Idle",
      mono: false,
      ok: !!output,
    },
  ];

  return (
    <section id="generator" className="relative scroll-mt-24 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Interactive Generator"
          title="Encrypt a database password"
          description="Everything runs locally in your browser. No password, plaintext, or output ever leaves this device."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
          {/* Main card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="glass-strong relative overflow-hidden p-6 sm:p-8"
          >
            {/* success glow */}
            <AnimatePresence>
              {output && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="pointer-events-none absolute -inset-px rounded-2xl ring-1 ring-emerald-400/30"
                />
              )}
            </AnimatePresence>

            {/* Input */}
            <label className="mb-2 block font-mono text-xs uppercase tracking-[0.18em] text-slate-500">
              Plaintext Password
            </label>
            <div className="relative">
              <input
                ref={inputRef}
                type={show ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter the database password…"
                spellCheck={false}
                autoComplete="off"
                className="input-field pr-12"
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
            <div className="mt-3 flex items-center gap-3">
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
            <label className="mb-2 mt-7 block font-mono text-xs uppercase tracking-[0.18em] text-slate-500">
              Encrypted Output · PCrypto Hex
            </label>
            <div className="group relative rounded-xl border border-white/10 bg-base-950/80 font-mono text-sm">
              {/* terminal chrome */}
              <div className="flex items-center justify-between border-b border-white/5 px-4 py-2">
                <div className="flex gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-500/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-600">
                  pcrypto · output
                </span>
              </div>
              <div className="min-h-[68px] break-all px-4 py-4 leading-relaxed">
                {split ? (
                  <motion.span
                    key={output}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    <span className="text-neon-300">{split.length}</span>
                    <span className="text-emerald-300">{split.cipher}</span>
                  </motion.span>
                ) : (
                  <span className="text-slate-600">// start typing — output encrypts live</span>
                )}
              </div>
              {output && (
                <div className="absolute right-3 top-12 flex gap-1.5">
                  <button
                    onClick={() => onCopy(output)}
                    className="grid h-8 w-8 place-items-center rounded-lg border border-white/10 bg-white/5 text-slate-300 transition hover:border-neon-400/50 hover:text-neon-200"
                    aria-label="Copy output"
                  >
                    {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
                  </button>
                  <button
                    onClick={() => setOutput("")}
                    className="grid h-8 w-8 place-items-center rounded-lg border border-white/10 bg-white/5 text-slate-300 transition hover:border-red-400/50 hover:text-red-300"
                    aria-label="Clear output"
                  >
                    <Eraser className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-4 py-2.5 text-sm font-semibold text-emerald-300">
                <Lock className="h-4 w-4" />
                Live encryption
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
              </span>
              <button onClick={onSample} className="btn btn-secondary">
                <Sparkles className="h-4 w-4" />
                Sample
              </button>
              <button onClick={onRandom} className="btn btn-secondary">
                <Dice5 className="h-4 w-4" />
                Random Password
              </button>
              <button onClick={onExport} disabled={!output} className="btn btn-secondary">
                <Download className="h-4 w-4" />
                Export
              </button>
              <button onClick={onReset} className="btn btn-ghost">
                <RotateCcw className="h-4 w-4" />
                Reset
              </button>
            </div>

            <p className="mt-4 font-mono text-[11px] text-slate-600">
              Output encrypts as you type · Shortcuts:{" "}
              <kbd className="rounded bg-white/5 px-1.5 py-0.5">Ctrl/⌘ + K</kbd> copy ·{" "}
              <kbd className="rounded bg-white/5 px-1.5 py-0.5">Esc</kbd> reset
            </p>
          </motion.div>

          {/* Side panel — metadata + stats + history */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-col gap-6"
          >
            {/* Metadata */}
            <div className="glass p-6">
              <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold text-slate-200">
                <Activity className="h-4 w-4 text-neon-300" />
                Encryption Metadata
              </h3>
              <dl className="grid grid-cols-2 gap-3">
                {meta.map((m) => (
                  <div key={m.label} className="rounded-xl border border-white/5 bg-white/[0.02] p-3">
                    <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate-500">
                      {m.label}
                    </dt>
                    <dd
                      className={`mt-1 text-sm font-semibold ${
                        "ok" in m
                          ? m.ok
                            ? "text-emerald-400"
                            : "text-slate-400"
                          : "text-slate-100"
                      } ${m.mono ? "font-mono" : ""}`}
                    >
                      {m.value}
                    </dd>
                  </div>
                ))}
              </dl>
              {/* live stats */}
              <div className="mt-4 grid grid-cols-3 gap-3 border-t border-white/5 pt-4">
                <Stat label="Blocks" value={output ? `${(output.length - 8) / 32}` : "0"} />
                <Stat label="Hex chars" value={output ? `${output.length}` : "0"} />
                <Stat label="Session" value={`${history.length}`} />
              </div>
            </div>

            {/* History */}
            <div className="glass flex flex-1 flex-col p-6">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="flex items-center gap-2 text-sm font-semibold text-slate-200">
                  <History className="h-4 w-4 text-neon-300" />
                  Recent Generations
                </h3>
                {history.length > 0 && (
                  <button
                    onClick={() => setHistory([])}
                    className="flex items-center gap-1 text-xs text-slate-500 transition hover:text-red-300"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Clear
                  </button>
                )}
              </div>
              <div className="scrollbar-thin max-h-64 space-y-2 overflow-y-auto pr-1">
                <AnimatePresence initial={false}>
                  {history.length === 0 ? (
                    <p className="py-6 text-center font-mono text-xs text-slate-600">
                      Session history is empty.
                      <br />
                      Nothing is persisted to disk.
                    </p>
                  ) : (
                    history.map((h) => (
                      <motion.button
                        key={h.id}
                        layout
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        onClick={() => onCopy(h.output, "Copied from history")}
                        className="group block w-full rounded-lg border border-white/5 bg-white/[0.02] p-2.5 text-left transition hover:border-neon-400/40 hover:bg-white/5"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[10px] text-slate-500">
                            {h.at} · {h.length}B
                          </span>
                          <Copy className="h-3 w-3 text-slate-600 transition group-hover:text-neon-200" />
                        </div>
                        <p className="mt-1 truncate font-mono text-xs text-slate-300">{h.output}</p>
                      </motion.button>
                    ))
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="text-center">
      <p className="font-mono text-lg font-bold text-neon-200">{value}</p>
      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-slate-500">{label}</p>
    </div>
  );
}
