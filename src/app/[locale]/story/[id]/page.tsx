import type { Metadata } from "next";
import { getFormatter, getLocale, getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { CoverageBar } from "@/components/CoverageBar";
import { FramingTabs } from "@/components/FramingTabs";
import { KhmerNote } from "@/components/KhmerNote";
import { OutletList, type OutletListItem } from "@/components/OutletList";
import { SectionHeading } from "@/components/SectionHeading";
import { StoryCard, StoryImage } from "@/components/StoryCard";
import { BlindspotBadge, CategoryTag, TimeAgo } from "@/components/bits";
import { Link } from "@/i18n/navigation";
import { dominantSide, outletCount, percentages } from "@/lib/coverage";
import { isKhmerText } from "@/lib/khmer";
import { pageMetadata } from "@/lib/seo";
import { getSource, sideOf } from "@/lib/sources";
import { getStory, getStoryFeed, relatedStories } from "@/lib/stories";
import { localizedSummary } from "@/lib/text";

export const dynamic = "force-dynamic";

type Params = Promise<{ locale: string; id: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale, id } = await params;
  const story = await getStory(id);
  if (!story) return {};
  const text = localizedSummary(story.summary, locale);
  return pageMetadata({ locale, path: `/story/${id}`, title: text.headline, description: text.summary, image: story.imageUrl });
}

export default async function StoryPage({ params }: { params: Params }) {
  const { locale: param, id } = await params;
  setRequestLocale(param);
  const locale = await getLocale();
  const t = await getTranslations();
  const format = await getFormatter();
  const feed = await getStoryFeed();
  const story = feed.stories.find((s) => s.id === id);
  if (!story) notFound();

  const text = localizedSummary(story.summary, locale);
  const lang = text.lang !== locale ? text.lang : undefined;
  const pct = percentages(story.coverage);
  const dominant = dominantSide(story.coverage);
  const first = story.articles[story.articles.length - 1];
  const firstOutlet = getSource(first.sourceId)?.name ?? first.sourceId;
  const related = relatedStories(feed, story);
  const items: OutletListItem[] = story.articles.map((a) => {
    const source = getSource(a.sourceId);
    const bias = source?.bias ?? "unrated";
    return {
      id: a.id,
      outlet: source?.name ?? a.sourceId,
      bias,
      side: sideOf(bias),
      title: a.title,
      url: a.url,
      timeLabel: format.relativeTime(new Date(a.publishedAt), { now: new Date(), style: "long" }),
      lang: isKhmerText(a.title) ? "km" : undefined,
    };
  });
  const sideRows: Array<{ label: string; value: number; color?: string }> = [
    { label: t("story.totalSources"), value: outletCount(story.coverage) },
    { label: t("story.leaningLeft"), value: story.coverage.left, color: "var(--left)" },
    { label: t("story.center"), value: story.coverage.center, color: "var(--center)" },
    { label: t("story.leaningRight"), value: story.coverage.right, color: "var(--right)" },
  ];
  if (story.coverage.unrated) sideRows.push({ label: t("story.notRated"), value: story.coverage.unrated, color: "var(--muted)" });

  return (
    <article className="grid gap-10 lg:grid-cols-3 lg:gap-12">
      <div className="min-w-0 space-y-8 lg:col-span-2">
        <header className="space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-sm text-muted">
            <CategoryTag category={story.category} />
            {story.regions.map((r) => (
              <Link key={r} href="/local" className="chip px-2.5 py-0.5 text-xs">
                {t(`locations.${r}` as "locations.KH")}
              </Link>
            ))}
            {story.blindspot && <BlindspotBadge side={story.blindspot} />}
          </div>
          <h1 className="headline max-w-[22ch] text-[2.125rem] font-semibold text-balance md:text-[2.75rem] xl:text-[3.125rem]" lang={lang}>
            {text.headline}
          </h1>
          {text.fallback && <KhmerNote />}
          <p className="border-t border-line pt-3 text-sm text-muted">
            {t("story.published", { time: "" })}
            <TimeAgo iso={story.firstSeen} /> · {t("story.updated", { time: "" })}
            <TimeAgo iso={story.lastUpdated} /> · {t("story.firstReported", { outlet: firstOutlet })}
          </p>
        </header>

        {story.imageUrl && (
          <div className="story-image aspect-[16/9] rounded-[1.375rem]">
            <StoryImage story={story} />
          </div>
        )}

        <FramingTabs text={text} generated={story.summary.generated} />
        <p className="-mt-4 px-1 text-xs text-muted">{story.summary.generated ? t("story.aiNote") : t("story.extractiveNote")}</p>

        <OutletList items={items} />

        {related.length > 0 && (
          <section>
            <SectionHeading title={t("story.moreLikeThis")} />
            <div className="grid gap-4 sm:grid-cols-2">
              {related.map((s) => (
                <StoryCard key={s.id} story={s} variant="compact" />
              ))}
            </div>
          </section>
        )}
      </div>

      <aside className="min-w-0 space-y-6">
        <div className="bezel">
        <section className="card p-5 md:p-6">
          <h2 className="display text-[1.375rem] font-semibold">{t("story.coverageDetails")}</h2>
          <dl className="mt-3 divide-y divide-line text-sm">
            {sideRows.map((row) => (
              <div key={row.label} className="flex items-center justify-between py-2.5">
                <dt className="flex items-center gap-2.5">
                  {row.color &&
                    (row.color === "var(--muted)" ? (
                      <span className="inline-block h-2.5 w-2.5 rounded-[2px] border border-dashed border-muted" aria-hidden="true" />
                    ) : (
                      <span className="inline-block h-2.5 w-2.5 rounded-[2px]" style={{ background: row.color }} aria-hidden="true" />
                    ))}
                  {row.label}
                </dt>
                <dd className="tabular font-semibold">{format.number(row.value)}</dd>
              </div>
            ))}
            <div className="flex items-center justify-between py-2.5">
              <dt>{t("story.lastUpdated")}</dt>
              <dd className="font-semibold">
                <TimeAgo iso={story.lastUpdated} />
              </dd>
            </div>
          </dl>
          <h3 className="kicker mt-6 text-ink">{t("story.biasDistribution")}</h3>
          {dominant && <p className="mt-1 text-sm text-muted">{t("story.mostly", { pct: dominant.pct, side: t(`bias.${dominant.side}`).toLowerCase() })}</p>}
          <div className="mt-3">
            <CoverageBar coverage={story.coverage} size="lg" showLegend />
          </div>
          <ul className="mt-4 grid grid-cols-3 gap-2 [text-align:center] text-xs text-muted">
            {(["left", "center", "right"] as const).map((side) => (
              <li key={side} className="relative overflow-hidden rounded-xl border border-line px-2 pt-3 pb-2.5">
                <span className="absolute inset-x-0 top-0 h-[3px]" style={{ background: `var(--${side})` }} aria-hidden="true" />
                <span className="tabular block font-serif text-[1.75rem] leading-none font-semibold text-ink">{pct[side]}%</span>
                <span className="mt-1.5 block">{t(`bias.${side}`)}</span>
              </li>
            ))}
          </ul>
          {story.coverage.unrated ? <p className="mt-3 text-xs text-muted">{t("story.unratedNote", { count: story.coverage.unrated })}</p> : null}
        </section>
        </div>

        <section className="panel p-5 md:p-6">
          <h2 className="kicker text-ink">
            {t("story.factuality")} · {t("story.ownership")}
          </h2>
          <p className="mt-3 text-sm">
            <span className="inline-flex items-center rounded-full border border-dashed border-muted px-2.5 py-0.5 text-xs font-semibold text-muted">{t("story.comingSoon")}</span>
          </p>
          <p className="mt-2 text-xs text-muted">{t("story.comingSoonText")}</p>
        </section>

        <section className="panel p-5 md:p-6">
          <h2 className="kicker text-ink">{t("story.similarTopics")}</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            <Link href={`/category/${story.category}`} className="chip">
              {t(`categories.${story.category}`)}
            </Link>
            {story.regions.map((r) => (
              <Link key={r} href="/local" className="chip">
                {t(`locations.${r}` as "locations.KH")}
              </Link>
            ))}
            {story.keywords.map((k) => (
              <Link key={k} href={`/search?q=${encodeURIComponent(k)}`} className="chip capitalize">
                {k}
              </Link>
            ))}
          </div>
        </section>
      </aside>
    </article>
  );
}
