"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { SectionHeading } from "./section-heading";

interface DocItem {
  q: string;
  rows: { term: string; desc: string }[];
}

const docs: DocItem[] = [
  {
    q: "Algorithm details",
    rows: [
      { term: "Square Cipher", desc: "128-bit block cipher operating on four 32-bit state words. Eight rounds total: rounds 1–7 use the Te table (S-box + MDS diffusion), round 8 uses the Se substitution box." },
      { term: "Round Keys", desc: "Nine sub-keys (RKE[0..8]) derived from the fixed encryption key. RKE[0] performs input whitening; RKE[1..7] feed the Te rounds; RKE[8] feeds the final Se round." },
      { term: "CBC Mode", desc: "Cipher Block Chaining with an all-zero (16-byte) initialization vector. Each plaintext block is XORed with the previous ciphertext block before encryption." },
      { term: "Padding Method", desc: "Zero padding. Plaintext is right-padded with 0x00 bytes up to the next multiple of 16 bytes. The original length is preserved separately in the prefix." },
      { term: "Output Encoding", desc: "An 8-character hex length prefix (original byte count) concatenated with the lowercase hex of the raw ciphertext bytes." },
    ],
  },
  {
    q: "Developer notes",
    rows: [
      { term: "UTF-8 Handling", desc: "Input is encoded as UTF-8 before processing. Multi-byte characters expand the byte length, which is reflected in the length prefix — not the character count." },
      { term: "Block Size", desc: "16 bytes (128 bits) per block. Ciphertext length is always a multiple of 32 hex characters; total output length is 8 + (blocks × 32)." },
      { term: "Hex Format", desc: "Lowercase, zero-padded, no separators or prefix. The length field is big-endian and always exactly 8 characters (supports up to 4 GiB of plaintext)." },
      { term: "Compatibility", desc: "Bit-for-bit identical to pcrypto.py and the Java PCrypto.encrypt(…). If ENCRYPTION_KEY changes in the Java code, the embedded round keys must be regenerated." },
      { term: "32-bit Arithmetic", desc: "All word operations are forced unsigned 32-bit via `>>> 0` in JavaScript to match Java/Python integer masking semantics exactly." },
    ],
  },
];

export function TechnicalDocs() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="docs" className="relative scroll-mt-24 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Technical documentation"
          title="Under the hood"
          description="For administrators, DevOps, and developers who need the exact specification behind the output."
        />

        <div className="mx-auto mt-12 max-w-3xl space-y-4">
          {docs.map((d, i) => {
            const isOpen = open === i;
            return (
              <motion.div
                key={d.q}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="glass overflow-hidden"
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between px-6 py-5 text-left"
                >
                  <span className="text-lg font-semibold text-slate-100">{d.q}</span>
                  <ChevronDown
                    className={`h-5 w-5 text-neon-300 transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <dl className="space-y-4 border-t border-white/5 px-6 py-5">
                        {d.rows.map((r) => (
                          <div key={r.term} className="grid gap-1 sm:grid-cols-[180px_1fr] sm:gap-4">
                            <dt className="font-mono text-sm font-semibold text-neon-200">{r.term}</dt>
                            <dd className="text-sm leading-relaxed text-slate-400">{r.desc}</dd>
                          </div>
                        ))}
                      </dl>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
