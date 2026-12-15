import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { BiasLabel } from "@/components/bits";
import { Link } from "@/i18n/navigation";
import { pageMetadata } from "@/lib/seo";
import { OUTLETS, SOURCES, outletOf, sideOf } from "@/lib/sources";
import type { Bias, Side } from "@/lib/types";

type Props = { params: Promise<{ locale: string }>; searchParams: Promise<{ side?: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale });
  return pageMetadata({ locale, path: "/sources", title: t("meta.sources"), description: t("sources.intro") });
}

const FILTERS: Array<Side | "unrated" | "all"> = ["all", "left", "center", "right", "unrated"];

export default async function SourcesPage({ params, searchParams }: Props) {
  const { locale } = await params;
  const { side } = await searchParams;
  setRequestLocale(locale);
  const t = await getTranslations();
  const filter = FILTERS.includes(side as Side) ? (side as Side | "unrated") : "all";
  const matches = (bias: Bias) => filter === "all" || (filter === "unrated" ? sideOf(bias) === null : sideOf(bias) === filter);
  const outlets = [...OUTLETS].filter((o) => matches(o.bias)).sort((a, b) => a.name.localeCompare(b.name));
  const feedCount = (id: string) => SOURCES.filter((s) => outletOf(s) === id).length;

  return (
    <div className="space-y-8">
      <header className="max-w-3xl">
        <h1 className="display text-[2.25rem] font-semibold text-balance md:text-[3rem]">{t("sources.title")}</h1>
        <p className="mt-4 leading-relaxed text-muted">{t("sources.intro")}</p>
        <p className="mt-3 text-sm leading-relaxed text-muted">{t("sources.unratedIntro")}</p>
      </header>
      <nav className="flex flex-wrap gap-2" aria-label={t("sources.filterBySide")}>
        {FILTERS.map((f) => (
          <Link key={f} href={f === "all" ? "/sources" : `/sources?side=${f}`} className="chip min-h-10 px-4" data-active={filter === f} aria-current={filter === f ? "page" : undefined}>
            {f !== "all" && f !== "unrated" && <span className="inline-block h-2 w-2 rounded-[2px]" style={{ background: `var(--${f})` }} aria-hidden="true" />}
            {f === "unrated" && <span className="inline-block h-2 w-2 rounded-[2px] border border-dashed border-current" aria-hidden="true" />}
            {f === "all" ? t("sources.all") : t(`bias.${f}`)}
          </Link>
        ))}
        <span className="tabular ml-1 self-center text-sm text-muted">{t("sources.count", { count: outlets.length })}</span>
      </nav>
      <div className="panel overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="kicker border-b border-line text-start">
              <th className="px-3 py-3 sm:px-4">{t("sources.outlet")}</th>
              <th className="hidden px-4 py-3 sm:table-cell">{t("sources.country")}</th>
              <th className="hidden px-4 py-3 sm:table-cell">{t("sources.language")}</th>
              <th className="hidden px-4 py-3 sm:table-cell">{t("sources.feeds")}</th>
              <th className="px-3 py-3 sm:px-4">{t("sources.rating")}</th>
            </tr>
          </thead>
          <tbody>
            {outlets.map((s) => (
              <tr key={s.id} className="border-b border-line transition-colors last:border-b-0 hover:bg-soft/60">
                <td className="px-3 py-3 font-medium sm:px-4">
                  <a href={s.homepage} className="link tap" target="_blank" rel="noopener noreferrer">
                    {s.name}
                  </a>
                  {/* On phones the country, language and feed columns fold into this line so the rating stays in view. */}
                  <span className="mt-0.5 block text-xs font-normal text-muted sm:hidden">
                    {s.country} · {t(`common.lang.${s.lang ?? "en"}`)} · {t("sources.feedCount", { count: feedCount(s.id) })}
                  </span>
                </td>
                <td className="hidden px-4 py-3 text-muted sm:table-cell">{s.country}</td>
                <td className="hidden px-4 py-3 text-muted sm:table-cell">{t(`common.lang.${s.lang ?? "en"}`)}</td>
                <td className="tabular hidden px-4 py-3 text-muted sm:table-cell">{t("sources.feedCount", { count: feedCount(s.id) })}</td>
                <td className="px-3 py-3 sm:px-4">
                  <BiasLabel bias={s.bias} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
