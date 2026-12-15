"use client";

import { useTranslations } from "next-intl";
import { useRef, useState } from "react";
import type { LocalizedSummary } from "@/lib/text";

type Tab = "summary" | "left" | "center" | "right";

/** The Ground News-style Summary / Left / Center / Right tabs on a story page. */
export function FramingTabs({ text, generated }: { text: LocalizedSummary; generated: boolean }) {
  const t = useTranslations("story");
  const [tab, setTab] = useState<Tab>("summary");
  const tabs: Array<{ id: Tab; label: string; color?: string }> = [
    { id: "summary", label: t("tabSummary") },
    { id: "left", label: t("tabLeft"), color: "var(--left)" },
    { id: "center", label: t("tabCenter"), color: "var(--center)" },
    { id: "right", label: t("tabRight"), color: "var(--right)" },
  ];
  const lang = text.lang;
  const refs = useRef<Array<HTMLButtonElement | null>>([]);

  // Arrow keys, Home and End move between tabs, as in any tab list.
  function onKeyDown(e: React.KeyboardEvent, index: number) {
    const last = tabs.length - 1;
    const next = e.key === "ArrowRight" ? (index === last ? 0 : index + 1) : e.key === "ArrowLeft" ? (index === 0 ? last : index - 1) : e.key === "Home" ? 0 : e.key === "End" ? last : null;
    if (next === null) return;
    e.preventDefault();
    setTab(tabs[next].id);
    refs.current[next]?.focus();
  }

  let body: React.ReactNode;
  if (tab === "summary") {
    body = (
      <>
        <p className="kicker">{t("neutralLabel")}</p>
        <p className="reading mt-3" lang={lang}>
          {text.summary}
        </p>
      </>
    );
  } else if (tab === "center") {
    body = (
      <>
        <p className="kicker">{t("centerLabel")}</p>
        <p className="mt-2 max-w-[65ch] text-sm leading-relaxed text-muted">{t("centerText")}</p>
        <p className="reading mt-4" lang={lang}>
          {text.summary}
        </p>
      </>
    );
  } else {
    const framing = tab === "left" ? text.leftFraming : text.rightFraming;
    body = (
      <>
        <p className="kicker">{tab === "left" ? t("leftLabel") : t("rightLabel")}</p>
        {framing ? (
          <p className="reading mt-3" lang={lang}>
            {framing}
          </p>
        ) : (
          <p className="mt-3 text-sm text-muted">{generated ? (tab === "left" ? t("noLeft") : t("noRight")) : t("noFraming")}</p>
        )}
      </>
    );
  }

  return (
    <div className="bezel">
      <section className="card overflow-hidden">
        <div className="flex border-b border-line px-2" role="tablist" aria-label={t("biasComparison")}>
          {tabs.map(({ id, label, color }, i) => (
            <button
              key={id}
              ref={(el) => {
                refs.current[i] = el;
              }}
              id={`framing-tab-${id}`}
              role="tab"
              type="button"
              aria-selected={tab === id}
              aria-controls="framing-panel"
              tabIndex={tab === id ? 0 : -1}
              onClick={() => setTab(id)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={`relative inline-flex min-h-12 flex-1 items-center justify-center gap-1.5 px-2 text-sm font-semibold transition-colors duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                tab === id ? "text-ink" : "text-muted hover:text-ink"
              }`}
            >
              {color && <span className="inline-block h-2 w-2 rounded-[2px]" style={{ background: color }} aria-hidden="true" />}
              {label}
              <span
                className="absolute inset-x-2 -bottom-px h-[3px] rounded-full transition-opacity duration-300"
                style={{ background: color ?? "var(--foreground)", opacity: tab === id ? 1 : 0 }}
                aria-hidden="true"
              />
            </button>
          ))}
        </div>
        <div id="framing-panel" className="p-5 md:p-7" role="tabpanel" aria-labelledby={`framing-tab-${tab}`} tabIndex={0}>
          {body}
        </div>
      </section>
    </div>
  );
}
