"use client";

import { Download, Mail, Send } from "lucide-react";
import { useState } from "react";
import { roles, site } from "@/lib/data";
import { asset } from "@/lib/utils";
import { GithubIcon, LinkedinIcon } from "./icons";
import { Reveal, Section } from "./ui";

type Values = { name: string; email: string; message: string; website: string };
type Errors = Partial<Record<keyof Values, string>>;

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(v: Values): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = "Please enter your name.";
  if (!emailRe.test(v.email.trim())) e.email = "Please enter a valid email address.";
  if (v.message.trim().length < 20) e.message = "Please write at least 20 characters.";
  if (v.message.length > 2000) e.message = "Please keep the message under 2000 characters.";
  return e;
}

export function Contact() {
  const [values, setValues] = useState<Values>({ name: "", email: "", message: "", website: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error" | "mailto">("idle");

  const set = (k: keyof Values) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    if (errors[k]) setErrors((x) => ({ ...x, [k]: undefined }));
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (values.website) return; // honeypot
    const errs = validate(values);
    setErrors(errs);
    if (Object.keys(errs).length) {
      document.getElementById(`c-${Object.keys(errs)[0]}`)?.focus();
      return;
    }

    if (!site.formEndpoint) {
      const subject = encodeURIComponent(`Portfolio enquiry from ${values.name.trim()}`);
      const body = encodeURIComponent(`${values.message.trim()}\n\n— ${values.name.trim()} (${values.email.trim()})`);
      window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
      setStatus("mailto");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(site.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ name: values.name, email: values.email, message: values.message }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("sent");
      setValues({ name: "", email: "", message: "", website: "" });
    } catch {
      setStatus("error");
    }
  };

  const field = "w-full rounded-xl border border-line bg-surface px-4 py-3 text-sm outline-none transition placeholder:text-muted/60 focus:border-violet";

  return (
    <Section
      id="contact"
      eyebrow="07 · Contact"
      title={<>Let&apos;s build something <span className="grad-text">production-grade</span>.</>}
      intro="Hiring for an AI platform, cloud platform, agentic AI or forward-deployment role? I'd like to hear about it."
    >
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <Reveal className="space-y-4">
          <a href={`mailto:${site.email}`} className="card flex items-center gap-4 p-5 transition hover:-translate-y-0.5">
            <Mail size={20} className="text-cyan" aria-hidden />
            <span><span className="block text-sm font-semibold">Email</span><span className="text-sm text-muted">{site.email}</span></span>
          </a>
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className="card flex items-center gap-4 p-5 transition hover:-translate-y-0.5">
            <LinkedinIcon className="h-5 w-5 text-cyan" />
            <span><span className="block text-sm font-semibold">LinkedIn</span><span className="text-sm text-muted">linkedin.com/in/prabu-k-0a50601b0</span></span>
          </a>
          <a href={site.github} target="_blank" rel="noopener noreferrer" className="card flex items-center gap-4 p-5 transition hover:-translate-y-0.5">
            <GithubIcon className="h-5 w-5 text-cyan" />
            <span><span className="block text-sm font-semibold">GitHub</span><span className="text-sm text-muted">{site.github.replace("https://", "")}</span></span>
          </a>

          <div className="card p-5">
            <p className="text-sm font-semibold">Download resume</p>
            <p className="mt-1 text-xs text-muted">Tailored versions for each role.</p>
            <ul className="mt-3 grid gap-2">
              {roles.map((r) => (
                <li key={r.id}>
                  <a
                    href={asset(r.resume)}
                    download={r.resumeName}
                    className="flex items-center justify-between rounded-lg border border-line px-3 py-2 text-sm transition hover:border-violet/50"
                  >
                    {r.title} <Download size={14} className="text-muted" aria-hidden />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <form onSubmit={onSubmit} noValidate className="card space-y-5 p-6 sm:p-8">
            <div className="hidden" aria-hidden>
              <label>Website<input tabIndex={-1} autoComplete="off" value={values.website} onChange={set("website")} /></label>
            </div>

            <div>
              <label htmlFor="c-name" className="mb-1.5 block text-sm font-medium">Name</label>
              <input id="c-name" value={values.name} onChange={set("name")} autoComplete="name" className={field}
                aria-invalid={!!errors.name} aria-describedby={errors.name ? "e-name" : undefined} placeholder="Your name" />
              {errors.name && <p id="e-name" role="alert" className="mt-1.5 text-xs text-red-500">{errors.name}</p>}
            </div>

            <div>
              <label htmlFor="c-email" className="mb-1.5 block text-sm font-medium">Email</label>
              <input id="c-email" type="email" value={values.email} onChange={set("email")} autoComplete="email" className={field}
                aria-invalid={!!errors.email} aria-describedby={errors.email ? "e-email" : undefined} placeholder="you@company.com" />
              {errors.email && <p id="e-email" role="alert" className="mt-1.5 text-xs text-red-500">{errors.email}</p>}
            </div>

            <div>
              <label htmlFor="c-message" className="mb-1.5 block text-sm font-medium">Message</label>
              <textarea id="c-message" rows={5} value={values.message} onChange={set("message")} className={field}
                aria-invalid={!!errors.message} aria-describedby={errors.message ? "e-message" : undefined}
                placeholder="Tell me about the role or project…" />
              {errors.message && <p id="e-message" role="alert" className="mt-1.5 text-xs text-red-500">{errors.message}</p>}
            </div>

            <button type="submit" disabled={status === "sending"}
              className="btn-primary inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-medium transition disabled:opacity-60">
              <Send size={15} aria-hidden /> {status === "sending" ? "Sending…" : "Send message"}
            </button>

            <p role="status" aria-live="polite" className="min-h-5 text-sm text-muted">
              {status === "sent" && "Thanks — your message is on its way. I'll reply soon."}
              {status === "mailto" && "Opening your email app with the message prefilled."}
              {status === "error" && `Couldn't send right now. Please email ${site.email} directly.`}
            </p>
          </form>
        </Reveal>
      </div>
    </Section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 py-8 text-sm text-muted sm:flex-row sm:px-8">
        <p>© {new Date().getFullYear()} Prabu K · Bangalore, India</p>
        <p className="font-mono text-xs">Built with Next.js, TypeScript, Tailwind &amp; Framer Motion</p>
      </div>
    </footer>
  );
}
