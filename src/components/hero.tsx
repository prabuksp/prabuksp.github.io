"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Download, MapPin, Mail, Radio } from "lucide-react";
import { roles, stats } from "@/lib/data";
import { asset } from "@/lib/utils";
import { useRole } from "./providers";
import { Avatar } from "./avatar";
import { Terminal } from "./terminal";

export function Hero() {
  const { role, setRole } = useRole();

  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden pt-28 sm:pt-36">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <div className="bg-grid absolute inset-0" />
        <div className="glow-a absolute -left-40 -top-40 h-[640px] w-[640px]" />
        <div className="glow-b absolute -right-40 top-10 h-[560px] w-[560px]" />
      </div>

      <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div>
          <div className="flex items-center gap-4">
            <Avatar size={64} />
            <div>
              <p className="text-lg font-semibold leading-tight tracking-tight">Prabu K</p>
              <p className="mt-0.5 text-sm text-muted">{role.title} · Bangalore, India</p>
            </div>
          </div>

          <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 font-mono text-xs text-muted">
            <Radio size={12} className="text-cyan" aria-hidden />
            Currently building production ML &amp; GenAI infrastructure
          </div>

          <div role="tablist" aria-label="View my profile as" className="mt-6 flex flex-wrap gap-2">
            {roles.map((r) => (
              <button
                key={r.id}
                role="tab"
                type="button"
                aria-selected={r.id === role.id}
                onClick={() => setRole(r.id)}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                  r.id === role.id
                    ? "border-transparent bg-fg text-bg"
                    : "border-line bg-surface text-muted hover:text-fg"
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>

          <h1 id="hero-title" className="mt-6 text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.4rem]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={role.id}
                className="block"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
              >
                {role.headline[0]} <span className="grad-text">{role.headline[1]}</span>
              </motion.span>
            </AnimatePresence>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg" aria-live="polite">
            {role.sub}
          </p>

          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
            <li className="flex items-center gap-2"><span className="font-mono text-cyan">2022→</span> Anko GCC</li>
            <li className="flex items-center gap-2"><MapPin size={14} aria-hidden /> Bangalore, India</li>
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="btn-primary inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-medium transition">
              Explore my work <ArrowRight size={16} aria-hidden />
            </a>
            <a
              href={asset(role.resume)}
              download={role.resumeName}
              className="inline-flex items-center gap-2 rounded-xl border border-line bg-surface px-5 py-3 text-sm font-medium transition hover:border-violet/50"
            >
              <Download size={16} aria-hidden /> Download resume
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-line px-5 py-3 text-sm font-medium text-muted transition hover:text-fg"
            >
              <Mail size={16} aria-hidden /> Contact me
            </a>
          </div>
        </div>

        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.15 }}>
          <Terminal />
        </motion.div>
      </div>

      <div className="mx-auto mt-16 max-w-6xl px-5 sm:px-8">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="bg-bg px-5 py-6">
              <dt className="sr-only">{s.label}</dt>
              <dd>
                <span className="grad-text text-3xl font-semibold tracking-tight sm:text-4xl">{s.value}</span>
                <span className="mt-2 block text-xs leading-snug text-muted sm:text-[13px]">{s.label}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
