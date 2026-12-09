"use client";

import { GraduationCap } from "lucide-react";
import { education, experience } from "@/lib/data";
import { useRole } from "./providers";
import { Reveal, Section } from "./ui";

export function Experience() {
  const { role } = useRole();
  return (
    <Section
      id="experience"
      eyebrow="05 · Experience"
      title="From intern to platform owner, all on one platform."
      intro="Anko GCC, Bangalore — an outcomes-first view of what I delivered."
    >
      <ol className="relative space-y-10 border-l border-line pl-6 sm:pl-10">
        {experience.map((job) => (
          <li key={job.title} className="relative">
            <span
              aria-hidden
              className={`absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-bg sm:-left-[47px] ${
                job.current ? "bg-cyan shadow-[0_0_0_4px_color-mix(in_srgb,var(--cyan)_25%,transparent)]" : "bg-violet"
              }`}
            />
            <Reveal>
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h3 className="text-xl font-semibold tracking-tight">{job.title}</h3>
                <span className="font-mono text-xs text-muted">{job.period}</span>
                {job.current && (
                  <span className="rounded-full bg-cyan/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-cyan">
                    Current
                  </span>
                )}
              </div>
              <p className="mt-1 text-sm text-muted">Anko GCC · Bangalore — {job.summary}</p>

              <ul className="mt-5 space-y-3">
                {job.wins.filter((w) => !w.roles || w.roles.includes(role.id)).map((w, i) => (
                  <li key={i} className="grid gap-x-4 gap-y-1 text-sm leading-relaxed sm:grid-cols-[9.5rem_1fr]">
                    {w.metric ? (
                      <span className="grad-text font-semibold">{w.metric}</span>
                    ) : (
                      <span className="hidden text-muted sm:block" aria-hidden>—</span>
                    )}
                    <span className="text-muted">{w.text}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </li>
        ))}
      </ol>

      <Reveal className="mt-14">
        <div className="card flex items-center gap-4 p-5">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-line bg-surface text-violet">
            <GraduationCap size={18} aria-hidden />
          </span>
          <div>
            <p className="font-semibold">{education.degree}</p>
            <p className="text-sm text-muted">{education.school} · {education.detail} · {education.period}</p>
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
