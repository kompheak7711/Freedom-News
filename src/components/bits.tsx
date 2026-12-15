import { getFormatter, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { sideOf } from "@/lib/sources";
import type { Bias, Category, Side } from "@/lib/types";

export async function BlindspotBadge({ side, small = false }: { side: Side; small?: boolean }) {
  const t = await getTranslations("blindspot");
  const color = side === "right" ? "var(--right)" : "var(--left)";
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 ${small ? "text-[11px]" : "text-xs"} font-semibold uppercase tracking-[0.06em] text-white`}
      style={{ background: color }}
      title={side === "left" ? t("leftDesc") : t("rightDesc")}
    >
      <span className="inline-block h-1.5 w-1.5 rounded-full bg-white/80" aria-hidden="true" />
      {t("badge", { side: await sideName(side) })}
    </span>
  );
}

async function sideName(side: Side): Promise<string> {
  const t = await getTranslations("bias");
  return t(side);
}

/** Relative time such as "2 hours ago", formatted for the current locale. */
export async function TimeAgo({ iso, className = "" }: { iso: string; className?: string }) {
  const format = await getFormatter();
  const t = await getTranslations("time");
  const date = new Date(iso);
  const diff = Date.now() - date.getTime();
  const text = diff < 60_000 ? t("justNow") : format.relativeTime(date, { now: new Date(), style: "long" });
  return (
    <time dateTime={iso} className={`tabular ${className}`} title={format.dateTime(date, { dateStyle: "medium", timeStyle: "short" })}>
      {text}
    </time>
  );
}

export async function CategoryTag({ category, small = false }: { category: Category; small?: boolean }) {
  const t = await getTranslations("categories");
  return (
    <Link href={`/category/${category}`} className={`tag tap ${small ? "" : "text-xs"}`}>
      {t(category)}
    </Link>
  );
}

/**
 * An outlet's rating. Rated outlets get their side's colour with the rating
 * in words; unrated outlets get a dashed outline, so they never look like
 * Center.
 */
export async function BiasLabel({ bias, compact = false }: { bias: Bias; compact?: boolean }) {
  const t = await getTranslations("bias");
  const side = sideOf(bias);
  const size = compact ? "text-[11px]" : "text-xs";
  if (!side) {
    return (
      <span className={`inline-flex items-center rounded-full border border-dashed border-muted px-2 py-px ${size} font-semibold text-muted`}>
        {t(bias)}
      </span>
    );
  }
  return (
    <span
      className={`inline-flex items-center rounded-full border border-transparent px-2 py-px ${size} font-semibold text-white`}
      style={{ background: `var(--${side})` }}
    >
      {t(bias)}
    </span>
  );
}

/** Initials in a neutral disc. Neutral on purpose: a hue could read as a side. */
export function OutletAvatar({ name, size = 28 }: { name: string; size?: number }) {
  const initials = name
    .replace(/\(.*?\)/g, "")
    .split(/\s+/)
    .filter((w) => /^[A-Za-z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join("") || name.slice(0, 1);
  return (
    <span
      aria-hidden="true"
      className="inline-flex shrink-0 items-center justify-center rounded-full border border-line bg-soft font-semibold text-ink"
      style={{ width: size, height: size, fontSize: size * 0.36 }}
    >
      {initials}
    </span>
  );
}
