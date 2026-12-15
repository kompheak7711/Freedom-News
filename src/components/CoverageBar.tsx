import { getTranslations } from "next-intl/server";
import { percentages } from "@/lib/coverage";
import type { Coverage, Side } from "@/lib/types";

const SIDES: Array<{ side: Side; className: string }> = [
  { side: "left", className: "bg-left" },
  { side: "center", className: "bg-center" },
  { side: "right", className: "bg-right" },
];

/**
 * The left/center/right bar, the same on every page: a thin segmented bar
 * and, under it, all three shares as a letter and a number, so colour is
 * never the only sign. Sizes change the bar's height only. Unrated outlets
 * are not in the bar; `showUnrated` adds a "+n not rated" note under it.
 */
export async function CoverageBar({
  coverage,
  size = "sm",
  showLegend = false,
  showUnrated = true,
}: {
  coverage: Coverage;
  size?: "sm" | "md" | "lg";
  showLegend?: boolean;
  showUnrated?: boolean;
}) {
  const t = await getTranslations();
  const pct = percentages(coverage);
  const short: Record<Side, string> = { left: t("bias.shortLeft"), center: t("bias.shortCenter"), right: t("bias.shortRight") };
  const height = size === "lg" ? "h-2.5" : size === "md" ? "h-2" : "h-1.5";
  const unrated = coverage.unrated ?? 0;
  return (
    <div>
      {coverage.total > 0 ? (
        <>
          <div
            className={`flex w-full gap-[2px] overflow-hidden rounded-full ${height}`}
            role="img"
            aria-label={t("coverage.aria", { left: pct.left, center: pct.center, right: pct.right })}
          >
            {SIDES.map(({ side, className }) =>
              pct[side] > 0 ? <div key={side} className={`${className} h-full min-w-[3px]`} style={{ flexBasis: `${pct[side]}%` }} /> : null,
            )}
          </div>
          <ul className={`tabular mt-1.5 flex items-center justify-between gap-2 ${size === "lg" ? "text-xs" : "text-[11px]"} font-medium text-muted`} aria-hidden="true">
            {SIDES.map(({ side, className }) => (
              <li key={side} className="inline-flex items-center gap-1.5">
                <span className={`${className} inline-block h-2 w-2 rounded-[2px]`} />
                <span className="font-semibold text-ink">{short[side]}</span>
                <span>{pct[side]}%</span>
              </li>
            ))}
          </ul>
        </>
      ) : (
        <p className="rounded-full border border-dashed border-line px-3 py-0.5 text-xs text-muted">{t("coverage.noRated")}</p>
      )}
      {(showLegend || (showUnrated && unrated > 0)) && (
        <p className="tabular mt-1 text-xs text-muted">
          {showLegend && t("coverage.breakdown", { left: coverage.left, center: coverage.center, right: coverage.right })}
          {showLegend && showUnrated && unrated > 0 && " · "}
          {showUnrated && unrated > 0 && t("coverage.unrated", { count: unrated })}
        </p>
      )}
    </div>
  );
}
