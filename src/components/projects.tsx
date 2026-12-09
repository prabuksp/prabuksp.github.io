"use client";

import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { projects } from "@/lib/data";
import { useRole } from "./providers";
import { Reveal, Section, Tag } from "./ui";

function onMove(e: React.MouseEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
}

export function Projects() {
  const { role } = useRole();
  const [all, setAll] = useState(false);
  const ordered = role.projects.map((id) => projects.find((p) => p.id === id)!).filter(Boolean);
  const shown = all ? ordered : ordered.slice(0, 6);

  const openCase = (id: string) => window.dispatchEvent(new CustomEvent("open-case", { detail: id }));

  return (
    <Section
      id="projects"
      eyebrow="03 · Featured projects"
      title="Platforms and systems running in production."
      intro={`Prioritised for the ${role.title} view. Every metric here comes from my resume.`}
    >
      <div className="grid gap-5 md:grid-cols-2">
        {shown.map((p, i) => (
          <Reveal key={p.id} delay={(i % 2) * 0.06}>
            <article onMouseMove={onMove} className="card spotlight flex h-full flex-col p-6">
              <p className="font-mono text-[11px] uppercase tracking-wider text-cyan">{p.kicker}</p>
              <h3 className="mt-2 text-lg font-semibold leading-snug tracking-tight">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{p.summary}</p>

              <ol className="mt-5 flex flex-wrap items-center gap-1.5 font-mono text-[11px]" aria-label="Flow">
                {p.flow.map((f, idx) => (
                  <li key={f} className="flex items-center gap-1.5">
                    <span className="rounded-md border border-line bg-bg2 px-2 py-1 text-fg/80">{f}</span>
                    {idx < p.flow.length - 1 && <ArrowRight size={11} className="text-cyan" aria-hidden />}
                  </li>
                ))}
              </ol>

              <dl className="mt-5 space-y-2 text-[13px] leading-relaxed">
                <div><dt className="inline font-medium text-fg">Problem · </dt><dd className="inline text-muted">{p.problem}</dd></div>
                <div><dt className="inline font-medium text-fg">Solution · </dt><dd className="inline text-muted">{p.solution}</dd></div>
              </dl>

              <ul className="mt-5 grid grid-cols-2 gap-3 border-t border-line pt-5 sm:grid-cols-3">
                {p.outcomes.map((o) => (
                  <li key={o.label}>
                    <span className="grad-text block text-xl font-semibold leading-tight">{o.value}</span>
                    <span className="mt-1 block text-[11px] leading-snug text-muted">{o.label}</span>
                  </li>
                ))}
              </ul>

              <ul className="mt-5 flex flex-wrap gap-1.5">
                {p.stack.slice(0, 8).map((s) => (
                  <li key={s}><Tag>{s}</Tag></li>
                ))}
              </ul>

              {p.caseStudy && (
                <div className="mt-auto pt-5">
                  <a
                    href="#case-studies"
                    onClick={() => openCase(p.caseStudy!)}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-violet transition hover:gap-2.5"
                  >
                    Read the case study <ArrowUpRight size={15} aria-hidden />
                  </a>
                </div>
              )}
            </article>
          </Reveal>
        ))}
      </div>

      {ordered.length > 6 && (
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={() => setAll((a) => !a)}
            className="rounded-xl border border-line bg-surface px-5 py-2.5 text-sm font-medium transition hover:border-violet/50"
          >
            {all ? "Show fewer projects" : `Show all ${ordered.length} projects`}
          </button>
        </div>
      )}
    </Section>
  );
}
