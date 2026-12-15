"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import type { Bias, Side } from "@/lib/types";
import { OutletAvatar } from "./bits";

export interface OutletListItem {
  id: string;
  outlet: string;
  bias: Bias;
  side: Side | null;
  title: string;
  url: string;
  timeLabel: string;
  lang?: "km";
}

type Filter = "all" | Side | "unrated";

/** The article list on a story page, filterable by the outlet's side. */
export function OutletList({ items }: { items: OutletListItem[] }) {
  const t = useTranslations();
  const [filter, setFilter] = useState<Filter>("all");
  const count = (f: Filter) => (f === "all" ? items.length : items.filter((i) => (f === "unrated" ? i.side === null : i.side === f)).length);
  const filters: Filter[] = ["all", "left", "center", "right", "unrated"];
  const shown = items.filter((i) => filter === "all" || (filter === "unrated" ? i.side === null : i.side === filter));

  return (
    <section>
      <div className="flex flex-wrap items-center gap-2 border-t border-ink pt-3 pb-4">
        <h2 className="display mr-3 text-[1.5rem] font-semibold md:text-[1.75rem]">{t("story.articlesHeading", { count: items.length })}</h2>
        {filters.map((f) =>
          f === "all" || count(f) > 0 ? (
            <button
              key={f}
              type="button"
              className="chip"
              data-active={filter === f}
              onClick={() => setFilter(f)}
              aria-pressed={filter === f}
            >
              {f !== "all" && f !== "unrated" && <span className="inline-block h-2 w-2 rounded-[2px]" style={{ background: `var(--${f})` }} aria-hidden="true" />}
              {f === "unrated" && <span className="inline-block h-2 w-2 rounded-[2px] border border-dashed border-current" aria-hidden="true" />}
              {f === "all" ? t("story.filterAll") : t(`bias.${f}`)}
              <span className="tabular opacity-70">{count(f)}</span>
            </button>
          ) : null,
        )}
      </div>
      <ul className="panel px-4 md:px-5">
        {shown.map((item) => (
          <li key={item.id} className="flex gap-3.5 border-b border-line py-4 last:border-b-0">
            <OutletAvatar name={item.outlet} size={32} />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2 text-xs text-muted">
                <span className="font-semibold text-ink">{item.outlet}</span>
                {item.side ? (
                  <span className="rounded-full px-2 py-px text-[11px] font-semibold text-white" style={{ background: `var(--${item.side})` }}>
                    {t(`bias.${item.bias}`)}
                  </span>
                ) : (
                  <span className="rounded-full border border-dashed border-muted px-2 py-px text-[11px] font-semibold text-muted">{t(`bias.${item.bias}`)}</span>
                )}
                <span className="tabular">{item.timeLabel}</span>
              </div>
              <a href={item.url} target="_blank" rel="noopener noreferrer" className="headline link mt-0.5 block py-1 text-[1.0625rem] font-semibold max-md:min-h-11" lang={item.lang}>
                {item.title}
              </a>
              <p className="mt-0.5 text-xs text-muted">{t("story.readAt", { outlet: item.outlet })} ↗</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
