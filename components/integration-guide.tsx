"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { SectionHeading } from "./section-heading";
import { CodeBlock } from "./ui/code-block";

const VALUE = "0000000c19cc433c308d14d899e02920de18437a";

const tabs = [
  {
    key: "yaml",
    label: "application.yml",
    filename: "config/application.yml",
    lang: "yaml" as const,
    code: `spring:
  datasource:
    url: jdbc:postgresql://localhost:5432/appdb
    username: app_user
    # PCrypto-encrypted — decrypted by your application at startup
    password: ${VALUE}`,
  },
  {
    key: "properties",
    label: "application.properties",
    filename: "config/application.properties",
    lang: "properties" as const,
    code: `spring.datasource.url=jdbc:postgresql://localhost:5432/appdb
spring.datasource.username=app_user
# PCrypto-encrypted value
spring.datasource.password=${VALUE}`,
  },
  {
    key: "cli",
    label: "CLI (reference)",
    filename: "terminal",
    lang: "shell" as const,
    code: `# Generate from the reference Python port
python3 pcrypto.py 'Demo$Pass123'
# -> ${VALUE}

# Verify against the known-answer test
python3 pcrypto.py --selftest
# -> self-test: PASS`,
  },
];

export function IntegrationGuide() {
  const [active, setActive] = useState(tabs[0].key);
  const current = tabs.find((t) => t.key === active)!;

  return (
    <section
      id="integration"
      className="relative scroll-mt-24 border-y border-white/5 bg-base-900/40 py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Integration"
          title="Drop it into your configuration"
          description="Paste the generated value wherever your application expects an encrypted datasource password. It is decrypted transparently at boot."
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6 }}
          className="mx-auto mt-12 max-w-3xl"
        >
          <div className="mb-4 flex flex-wrap gap-2">
            {tabs.map((t) => (
              <button
                key={t.key}
                onClick={() => setActive(t.key)}
                className={`rounded-xl px-4 py-2 font-mono text-xs font-semibold transition ${
                  active === t.key
                    ? "border border-neon-400/50 bg-neon-500/15 text-neon-200 shadow-glow"
                    : "border border-white/10 bg-white/5 text-slate-400 hover:text-slate-200"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          <motion.div key={active} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
            <CodeBlock code={current.code} filename={current.filename} lang={current.lang} />
          </motion.div>

          <p className="mt-4 text-center text-sm text-slate-500">
            ⚠️ Store configuration files with encrypted secrets in a secured repository or vault —
            the encryption protects the value at rest, not access to the file.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
