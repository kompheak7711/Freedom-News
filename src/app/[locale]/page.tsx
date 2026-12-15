import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { DailyBriefing } from "@/components/DailyBriefing";
import { SectionHeading } from "@/components/SectionHeading";
import { StoryCard } from "@/components/StoryCard";
import { TimeAgo } from "@/components/bits";
import { Link } from "@/i18n/navigation";
import { pageMetadata } from "@/lib/seo";
import { OUTLETS } from "@/lib/sources";
import { blindspotStories, getStoryFeed, storiesInCategory } from "@/lib/stories";
import { CATEGORIES } from "@/lib/types";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  return pageMetadata({ locale, path: "/", title: `${t("siteName")} — ${t("tagline")}`, description: t("description") });
}

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();
  const feed = await getStoryFeed();
  const [hero, ...rest] = feed.stories;
  const topList = rest.slice(0, 6);
  const briefing = feed.stories.slice(0, 5);
  const grid = rest.slice(6, 18);
  const blindspots = blindspotStories(feed).slice(0, 4);
  const sections = CATEGORIES.map((c) => ({ category: c, stories: storiesInCategory(feed, c) }))
    .filter((s) => s.stories.length >= 2)
    .sort((a, b) => b.stories.length - a.stories.length)
    .slice(0, 3);

  return (
    <div className="space-y-12 md:space-y-16">
      <div className="space-y-3">
        {feed.demo && (
          <p className="rounded-full border border-amber-400/70 bg-amber-50 px-4 py-1.5 text-sm text-amber-900 dark:border-amber-700/60 dark:bg-amber-950/60 dark:text-amber-200">
            {t("home.demoBanner")}
          </p>
        )}

        <p className="tabular flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
          <span className="inline-flex items-center gap-2">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            {t("home.feedStats", { articles: feed.articleCount, outlets: OUTLETS.length })}
          </span>
          <span aria-hidden="true" className="text-line">/</span>
          <span>
            {t("home.updated", { time: "" })}
            <TimeAgo iso={feed.generatedAt} />
          </span>
          {feed.failedSources.length > 0 && <span>{t("home.feedsUnavailable", { count: feed.failedSources.length })}</span>}
        </p>
      </div>

      {!hero ? (
        <p className="empty p-10">{t("home.empty")}</p>
      ) : (
        <>
          <section className="-mt-6 grid gap-6 md:-mt-10 lg:grid-cols-3 lg:gap-8">
            <div className="space-y-10 lg:col-span-2">
              <h2 className="sr-only">{t("home.topStory")}</h2>
              <StoryCard story={hero} variant="hero" />
              {grid.length > 0 && (
                <section>
                  <SectionHeading title={t("home.latest")} />
                  <div className="grid gap-5 sm:grid-cols-2">
                    {grid.map((story) => (
                      <StoryCard key={story.id} story={story} />
                    ))}
                  </div>
                </section>
              )}
            </div>
            <div className="space-y-6">
              <DailyBriefing stories={briefing} />
              <section className="panel px-5 pt-4 pb-2">
                <h2 className="kicker text-ink">{t("home.topNews")}</h2>
                <div>
                  {topList.map((story, i) => (
                    <StoryCard key={story.id} story={story} variant="row" rank={i + 2} />
                  ))}
                </div>
              </section>
            </div>
          </section>

          {blindspots.length > 0 && (
            <section className="rounded-[1.375rem] border border-line bg-soft px-4 pt-5 pb-5 md:px-8 md:pt-7 md:pb-8">
              <SectionHeading title={t("home.blindspotSection")} href="/blindspot" linkLabel={t("blindspot.viewFeed")}>
                {t("blindspot.subtitle")}
              </SectionHeading>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {blindspots.map((story) => (
                  <StoryCard key={story.id} story={story} />
                ))}
              </div>
            </section>
          )}

          {sections.map(({ category, stories }) => (
            <section key={category}>
              <SectionHeading
                title={t("home.moreIn", { category: t(`categories.${category}`) })}
                href={`/category/${category}`}
                linkLabel={t("common.viewAll")}
              />
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {stories.slice(0, 4).map((story) => (
                  <StoryCard key={story.id} story={story} variant="compact" />
                ))}
              </div>
            </section>
          ))}

          <p className="[text-align:center] text-sm text-muted">
            <Link href="/sources" className="link tap">
              {t("nav.sources")}
            </Link>
          </p>
        </>
      )}
    </div>
  );
}
