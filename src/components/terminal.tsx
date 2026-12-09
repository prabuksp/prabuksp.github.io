"use client";

import { useEffect, useRef, useState } from "react";
import { useRole } from "./providers";
import { projects, roles, site, stats } from "@/lib/data";
import { asset } from "@/lib/utils";

type Line = { kind: "cmd" | "out"; text: string };

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const bootCommands = ["whoami", "expertise", "currently_building"];
const quick = ["help", "impact", "projects", "resume", "contact"];

export function Terminal() {
  const { role, setRole } = useRole();
  const [lines, setLines] = useState<Line[]>([]);
  const [typing, setTyping] = useState("");
  const [booting, setBooting] = useState(true);
  const [value, setValue] = useState("");
  const scroller = useRef<HTMLDivElement>(null);
  const history = useRef<string[]>([]);
  const cursor = useRef(-1);

  const run = (cmd: string): Line[] => {
    const c = cmd.trim().toLowerCase();
    const [name, arg] = c.split(/\s+/);
    switch (name) {
      case "whoami": return [{ kind: "out", text: role.terminal.whoami }];
      case "expertise": return [{ kind: "out", text: role.terminal.expertise }];
      case "currently_building": return [{ kind: "out", text: role.terminal.building }];
      case "impact": return stats.map((s) => ({ kind: "out" as const, text: `${s.value.padEnd(6)} ${s.label}` }));
      case "projects":
        return role.projects.slice(0, 5).map((id) => ({
          kind: "out" as const,
          text: `• ${projects.find((p) => p.id === id)?.title ?? id}`,
        }));
      case "roles": return roles.map((r) => ({ kind: "out" as const, text: `${r.id.padEnd(9)} ${r.title}` }));
      case "role": {
        const next = roles.find((r) => r.id === arg);
        if (!next) return [{ kind: "out", text: "usage: role <platform|cloud|agentic|forward>" }];
        setRole(next.id);
        return [{ kind: "out", text: `switched to ${next.title}` }];
      }
      case "resume": {
        const a = document.createElement("a");
        a.href = asset(role.resume);
        a.download = role.resumeName;
        a.click();
        return [{ kind: "out", text: `downloading ${role.resumeName} …` }];
      }
      case "contact":
        return [
          { kind: "out", text: `email     ${site.email}` },
          { kind: "out", text: `linkedin  ${site.linkedin.replace("https://www.", "")}` },
        ];
      case "help":
        return [{ kind: "out", text: "whoami · expertise · currently_building · impact · projects" }, { kind: "out", text: "roles · role <id> · resume · contact · clear" }];
      default:
        return [{ kind: "out", text: `command not found: ${c} — try 'help'` }];
    }
  };

  // Boot sequence replays whenever the selected role changes.
  useEffect(() => {
    let cancelled = false;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const out = (c: string): Line => {
      if (c === "whoami") return { kind: "out", text: role.terminal.whoami };
      if (c === "expertise") return { kind: "out", text: role.terminal.expertise };
      return { kind: "out", text: role.terminal.building };
    };
    (async () => {
      setBooting(true);
      setLines([]);
      for (const cmd of bootCommands) {
        if (cancelled) return;
        if (!reduce) {
          for (let i = 1; i <= cmd.length; i++) {
            setTyping(cmd.slice(0, i));
            await sleep(32);
            if (cancelled) return;
          }
          await sleep(220);
        }
        setTyping("");
        setLines((l) => [...l, { kind: "cmd", text: cmd }, out(cmd)]);
        if (!reduce) await sleep(260);
      }
      if (!cancelled) setBooting(false);
    })();
    return () => {
      cancelled = true;
      setTyping("");
    };
  }, [role]);

  useEffect(() => {
    const el = scroller.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines, typing]);

  const submit = (cmd: string) => {
    const c = cmd.trim();
    if (!c) return;
    history.current.push(c);
    cursor.current = history.current.length;
    if (c.toLowerCase() === "clear") return setLines([]);
    setLines((l) => [...l, { kind: "cmd", text: c }, ...run(c)]);
  };

  const onKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "ArrowUp" && history.current.length) {
      e.preventDefault();
      cursor.current = Math.max(0, cursor.current - 1);
      setValue(history.current[cursor.current] ?? "");
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      cursor.current = Math.min(history.current.length, cursor.current + 1);
      setValue(history.current[cursor.current] ?? "");
    }
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-[var(--code-bg)] shadow-2xl shadow-violet/10">
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" aria-hidden />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" aria-hidden />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" aria-hidden />
        <span className="ml-3 font-mono text-xs text-white/50">prabu@platform: ~</span>
      </div>

      <div
        ref={scroller}
        className="thin-scroll h-72 overflow-y-auto px-4 py-4 font-mono text-[13px] leading-6 text-white/85"
        role="log"
        aria-label="Interactive terminal output"
        tabIndex={0}
      >
        {lines.map((l, i) =>
          l.kind === "cmd" ? (
            <div key={i} className="mt-2 first:mt-0">
              <span className="text-cyan">$</span> {l.text}
            </div>
          ) : (
            <div key={i} className="whitespace-pre-wrap text-white/70">{l.text}</div>
          ),
        )}
        {booting && (
          <div className="mt-2">
            <span className="text-cyan">$</span> {typing}
            <span className="caret" aria-hidden />
          </div>
        )}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          submit(value);
          setValue("");
        }}
        className="flex items-center gap-2 border-t border-white/10 px-4 py-3 font-mono text-[13px]"
      >
        <span className="text-cyan" aria-hidden>$</span>
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={onKey}
          disabled={booting}
          aria-label="Type a command, for example help"
          placeholder={booting ? "" : "type 'help'"}
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          className="w-full bg-transparent text-white outline-none placeholder:text-white/30"
        />
      </form>

      <div className="flex flex-wrap gap-2 border-t border-white/10 px-4 py-3">
        {quick.map((q) => (
          <button
            key={q}
            type="button"
            disabled={booting}
            onClick={() => submit(q)}
            className="rounded-md border border-white/15 px-2 py-1 font-mono text-[11px] text-white/60 transition hover:border-cyan/60 hover:text-cyan disabled:opacity-40"
          >
            {q}
          </button>
        ))}
      </div>
    </div>
  );
}
