"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown, Copy, PenLine } from "lucide-react";
import { useEffect, useState } from "react";
import { caseStudies, type Item } from "@/lib/data";
import { FlowDiagram } from "./flow-diagram";
import { Reveal, Section, Tag } from "./ui";

function Items({ items, list }: { items: Item[]; list?: boolean }) {
  const render = (it: Item, i: number) =>
    typeof it === "string" ? (
      <span key={i}>{it}</span>
    ) : (
      <span
        key={i}
        className="inline-flex items-start gap-2 rounded-lg border border-dashed border-amber-500/50 bg-amber-500/5 px-2.5 py-1.5 text-[13px] text-amber-600 dark:text-amber-300"
      >
        <PenLine size={13} className="mt-0.5 shrink-0" aria-hidden />
        <span><b className="font-semibold">Placeholder:</b> {it.placeholder}</span>
      </span>
    );

  return list ? (
    <ul className="list-disc space-y-2 pl-5 marker:text-violet">
      {items.map((it, i) => <li key={i}>{render(it, i)}</li>)}
    </ul>
  ) : (
    <div className="space-y-2">{items.map((it, i) => <p key={i}>{render(it, i)}</p>)}</div>
  );
}

function Code({ file, code }: { file: string; code: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-[var(--code-bg)]">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-2">
        <span className="font-mono text-[11px] text-white/50">{file}</span>
        <button
          type="button"
          onClick={async () => {
            await navigator.clipboard?.writeText(code);
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
          }}
          className="flex items-center gap-1.5 rounded-md px-2 py-1 font-mono text-[11px] text-white/60 hover:text-white"
          aria-label="Copy code"
        >
          {copied ? <Check size={12} aria-hidden /> : <Copy size={12} aria-hidden />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="thin-scroll overflow-x-auto p-4 font-mono text-[12.5px] leading-6 text-white/85">
        <code>{code}</code>
      </pre>
    </div>
  );
}

function Block({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <div>
      <h4 className="flex items-center gap-2.5 text-sm font-semibold">
        <span className="font-mono text-xs text-cyan">{String(n).padStart(2, "0")}</span>
        {title}
      </h4>
      <div className="mt-2 text-sm leading-relaxed text-muted">{children}</div>
    </div>
  );
}

export function CaseStudies() {
  const [open, setOpen] = useState<string | null>("chanakya");

  useEffect(() => {
    const onOpen = (e: Event) => setOpen((e as CustomEvent<string>).detail);
    window.addEventListener("open-case", onOpen);
    return () => window.removeEventListener("open-case", onOpen);
  }, []);

  return (
    <Section
      id="case-studies"
      eyebrow="04 · Engineering case studies"
      title="How the work was designed, built and debugged."
      intro="Expand a case study for the problem, architecture, decisions, implementation and results. Code is illustrative; amber placeholders mark details only I can fill in."
    >
      <div className="space-y-3">
        {caseStudies.map((c, i) => {
          const isOpen = open === c.id;
          return (
            <Reveal key={c.id} delay={i * 0.04}>
              <article id={`case-${c.id}`} className="card overflow-hidden">
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`panel-${c.id}`}
                    onClick={() => setOpen(isOpen ? null : c.id)}
                    className="flex w-full items-start justify-between gap-4 p-5 text-left sm:p-6"
                  >
                    <span>
                      <span className="font-mono text-[11px] uppercase tracking-wider text-cyan">
                        Case study {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="mt-1 block text-lg font-semibold tracking-tight">{c.title}</span>
                      <span className="mt-1 block text-sm font-normal text-muted">{c.tagline}</span>
                    </span>
                    <ChevronDown
                      size={20}
                      aria-hidden
                      className={`mt-2 shrink-0 text-muted transition-transform ${isOpen ? "rotate-180" : ""}`}
                    />
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`panel-${c.id}`}
                      role="region"
                      aria-label={c.title}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="space-y-8 border-t border-line p-5 sm:p-6">
                        <ul className="flex flex-wrap gap-1.5">{c.stack.map((s) => <li key={s}><Tag>{s}</Tag></li>)}</ul>

                        <div className="grid gap-8 md:grid-cols-2">
                          <Block n={1} title="Business problem"><Items items={c.problem} /></Block>
                          <Block n={2} title="Technical challenge"><Items items={c.challenge} /></Block>
                        </div>

                        <Block n={3} title="Architecture">
                          <FlowDiagram diagram={c.diagram} label={`Architecture diagram: ${c.title}`} />
                        </Block>

                        <Block n={4} title="Engineering decisions"><Items items={c.decisions} list /></Block>

                        <Block n={5} title="Implementation">
                          <div className="mb-3"><Items items={[c.implementation.text]} /></div>
                          <Code file={c.implementation.file} code={c.implementation.code} />
                        </Block>

                        <div className="grid gap-8 md:grid-cols-2">
                          <Block n={6} title="Challenges & troubleshooting"><Items items={c.troubleshooting} list /></Block>
                          <Block n={7} title="Results"><Items items={c.results} list /></Block>
                        </div>

                        <Block n={8} title="Lessons learned"><Items items={c.lessons} list /></Block>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </article>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
