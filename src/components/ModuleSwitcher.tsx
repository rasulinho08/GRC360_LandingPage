"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { ArrowRight, Check } from "lucide-react";
import type { ModuleSlug } from "@/site/types";
import { ModuleIcon } from "./icons";

export type SwitcherItem = {
  slug: ModuleSlug;
  name: string;
  title: string;
  lead: string;
  points: string[];
  href: string;
  visual: ReactNode;
};

/**
 * The modules as a tab list on the left and the chosen module's real screen on the right. Arrow
 * keys move between tabs (WAI-ARIA tabs pattern); every tab also links to its full page.
 */
export function ModuleSwitcher({ items, label, more }: { items: SwitcherItem[]; label: string; more: string }) {
  const [i, setI] = useState(0);
  const cur = items[i];

  function onKey(e: React.KeyboardEvent) {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp" && e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const d = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : -1;
    const n = (i + d + items.length) % items.length;
    setI(n);
    document.getElementById(`mod-tab-${items[n].slug}`)?.focus();
  }

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-12">
      <div role="tablist" aria-label={label} aria-orientation="vertical" onKeyDown={onKey} className="flex gap-1 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0">
        {items.map((m, n) => {
          const active = n === i;
          return (
            <button
              key={m.slug}
              id={`mod-tab-${m.slug}`}
              type="button"
              role="tab"
              aria-selected={active}
              aria-controls="mod-panel"
              tabIndex={active ? 0 : -1}
              onClick={() => setI(n)}
              className={`flex shrink-0 items-center gap-3 rounded-lg border px-3.5 py-3 text-left text-[15px] transition-colors lg:w-full ${
                active ? "border-brand bg-surface font-semibold text-ink" : "border-transparent text-ink-2 hover:bg-surface-2 hover:text-ink"
              }`}
            >
              <ModuleIcon slug={m.slug} className={`h-[18px] w-[18px] shrink-0 ${active ? "text-brand" : "text-ink-3"}`} />
              <span className="whitespace-nowrap lg:whitespace-normal">{m.name}</span>
            </button>
          );
        })}
      </div>

      <div id="mod-panel" role="tabpanel" aria-labelledby={`mod-tab-${cur.slug}`} className="min-w-0">
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_260px] xl:items-start">
          <div className="xl:order-2">
            <h3 className="text-[22px] font-semibold leading-[1.25] text-ink">{cur.title}</h3>
            <p className="mt-3 text-[15.5px] leading-[1.65] text-ink-2">{cur.lead}</p>
            <ul className="mt-5 space-y-2.5">
              {cur.points.map((pt) => (
                <li key={pt} className="flex gap-2.5 text-[15px] leading-[1.5] text-ink">
                  <Check className="mt-[3px] h-4 w-4 shrink-0 text-brand" strokeWidth={2.25} />
                  {pt}
                </li>
              ))}
            </ul>
            <Link href={cur.href} className="inline-link mt-6 inline-flex items-center gap-1.5 text-[15px] font-medium">
              {more} {cur.name} <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="xl:order-1">{cur.visual}</div>
        </div>
      </div>
    </div>
  );
}
