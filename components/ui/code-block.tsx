"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { useToast } from "./toast";

/**
 * Terminal-styled code block with a copy button and very lightweight,
 * token-based highlighting for YAML / properties / shell snippets.
 */
export function CodeBlock({
  code,
  filename,
  lang = "yaml",
}: {
  code: string;
  filename?: string;
  lang?: "yaml" | "properties" | "shell" | "java";
}) {
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
      toast("Snippet copied", "success");
    } catch {
      toast("Clipboard unavailable", "error");
    }
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-base-950/80 shadow-panel">
      <div className="flex items-center justify-between border-b border-white/5 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-red-500/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
          </div>
          {filename && (
            <span className="ml-2 font-mono text-xs text-slate-500">{filename}</span>
          )}
        </div>
        <button
          onClick={copy}
          className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[11px] text-slate-300 transition hover:border-neon-400/50 hover:text-neon-200"
        >
          {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="scrollbar-thin overflow-x-auto p-4 font-mono text-sm leading-relaxed">
        <code>{highlight(code, lang)}</code>
      </pre>
    </div>
  );
}

function highlight(code: string, lang: string) {
  return code.split("\n").map((line, i) => (
    <div key={i} className="whitespace-pre">
      {tokenize(line, lang)}
    </div>
  ));
}

function tokenize(line: string, lang: string) {
  // comments
  if (line.trimStart().startsWith("#")) {
    return <span className="text-slate-600">{line}</span>;
  }
  const longHex = line.match(/[0-9a-f]{16,}/i);
  if (lang === "yaml" || lang === "properties") {
    const m = line.match(/^(\s*)([\w.\-]+)(\s*[:=]\s*)(.*)$/);
    if (m) {
      const [, indent, key, sep, val] = m;
      return (
        <>
          <span>{indent}</span>
          <span className="text-neon-300">{key}</span>
          <span className="text-slate-500">{sep}</span>
          <span className={longHex && val.includes(longHex[0]) ? "text-emerald-300" : "text-amber-200"}>
            {val}
          </span>
        </>
      );
    }
  }
  if (lang === "shell") {
    const parts = line.split(" ");
    return (
      <>
        {parts.map((p, idx) => (
          <span key={idx} className={idx === 0 ? "text-emerald-300" : p.startsWith("--") ? "text-neon-300" : "text-slate-300"}>
            {p}
            {idx < parts.length - 1 ? " " : ""}
          </span>
        ))}
      </>
    );
  }
  return <span className="text-slate-300">{line}</span>;
}
