"use client";

import { Activity, Boxes, Brain, Bot, Cloud, Code, Workflow } from "lucide-react";
import { skillGroups } from "@/lib/data";
import { useRole } from "./providers";
import { Reveal, Section, Tag } from "./ui";
import { motion } from "framer-motion";

const icons: Record<string, React.ComponentType<{ size?: number; className?: string }>> = {
  cloud: Cloud,
  k8s: Boxes,
  mlops: Workflow,
  observability: Activity,
  genai: Bot,
  ml: Brain,
  lang: Code,
};

const focus = [
  { icon: Boxes, title: "ML platform engineering", text: "EKS, Airflow, MLflow, JupyterHub and KubeRay run as one standard path from notebook to production." },
  { icon: Bot, title: "GenAI & agentic systems", text: "Multi-agent workflows, RAG and LLM apps with tracing, cost monitoring and human-in-the-loop controls." },
  { icon: Cloud, title: "Cloud automation", text: "Terraform, CDK and CloudFormation plus Helm, ArgoCD and CI/CD that promotes ML safely." },
  { icon: Activity, title: "Observability & cost", text: "Prometheus, Grafana, Kubecost and Langfuse turn telemetry and spend into decisions." },
];

export function About() {
  return (
    <Section
      id="about"
      eyebrow="01 · About"
      title={<>An engineer who understands both <span className="grad-text">infrastructure</span> and production ML.</>}
    >
      <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <Reveal className="space-y-5 text-base leading-relaxed text-muted">
          <p>
            I&apos;m Prabu, a machine learning engineer at Anko GCC in Bangalore. I joined as an MLOps intern in 2022 and
            grew into co-architecting <span className="text-fg">Chanakya</span>, an AWS EKS ML platform that now supports
            200+ production ML pipelines.
          </p>
          <p>
            Today I run LLM inference on KubeRay Serve and AWS Inferentia, build the observability and cost governance
            behind our AI systems, and ship production GenAI work — multi-agent systems, RAG and voice agents — to real
            users.
          </p>
          <p>
            I work across the full path from a business problem to a running, monitored, cost-aware system, which is why
            I&apos;m equally comfortable debugging a Kubernetes rollout and shaping an agent workflow with the team that
            will use it.
          </p>
        </Reveal>

        <div className="grid gap-3 sm:grid-cols-2">
          {focus.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.06}>
              <div className="card h-full p-5">
                <f.icon size={18} className="text-cyan" aria-hidden />
                <h3 className="mt-3 text-sm font-semibold">{f.title}</h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-muted">{f.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}

export function Skills() {
  const { role } = useRole();
  const ordered = role.skills.map((id) => skillGroups.find((g) => g.id === id)!).filter(Boolean);

  return (
    <Section
      id="skills"
      eyebrow="02 · Technical skills"
      title="The stack I use to ship and run AI systems."
      intro={`Ordered for the ${role.title} view — switch the role in the hero to re-prioritise.`}
    >
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {ordered.map((g, i) => {
          const Icon = icons[g.id] ?? Code;
          return (
            <motion.div key={g.id} layout transition={{ duration: 0.35 }} className={`card p-6 ${i < 2 ? "lg:col-span-1" : ""}`}>
              <div className="flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-lg border border-line bg-surface text-violet">
                  <Icon size={17} />
                </span>
                <h3 className="font-semibold tracking-tight">{g.title}</h3>
              </div>
              <p className="mt-3 text-[13px] text-muted">{g.blurb}</p>
              <ul className="mt-4 flex flex-wrap gap-1.5">
                {g.items.map((s) => (
                  <li key={s}><Tag>{s}</Tag></li>
                ))}
              </ul>
            </motion.div>
          );
        })}
      </div>
    </Section>
  );
}
