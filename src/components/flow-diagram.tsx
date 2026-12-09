import { ChevronDown, ChevronRight } from "lucide-react";
import type { Diagram } from "@/lib/data";

export function FlowDiagram({ diagram, label }: { diagram: Diagram; label: string }) {
  return (
    <figure className="rounded-xl border border-line bg-bg2/60 p-4 sm:p-5">
      <div role="img" aria-label={label} className="flex flex-col items-stretch gap-2 lg:flex-row">
        {diagram.map((layer, i) => (
          <div key={layer.title} className="flex flex-col items-stretch gap-2 lg:flex-1 lg:flex-row">
            <div className="flex-1 rounded-lg border border-line bg-bg p-3">
              <p className="font-mono text-[10px] uppercase tracking-widest text-cyan">{layer.title}</p>
              <ul className="mt-2 space-y-1.5">
                {layer.nodes.map((n) => (
                  <li key={n.name} className="rounded-md border border-line bg-surface px-2.5 py-1.5 text-[12px] leading-tight">
                    {n.name}
                    {n.note && <span className="mt-0.5 block text-[10px] text-muted">{n.note}</span>}
                  </li>
                ))}
              </ul>
            </div>
            {i < diagram.length - 1 && (
              <div className="flex items-center justify-center text-cyan" aria-hidden>
                <ChevronDown size={16} className="lg:hidden" />
                <div className="hidden items-center lg:flex">
                  <span className="flow-line h-px w-3" />
                  <ChevronRight size={14} />
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
      <figcaption className="mt-3 text-center font-mono text-[10px] text-muted">
        Simplified architecture overview · components as used in the project
      </figcaption>
    </figure>
  );
}
