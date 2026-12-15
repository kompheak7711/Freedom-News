import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArticleRow } from "@/components/ArticleRow";
import { LocationPicker } from "@/components/LocationPicker";
import { SectionHeading } from "@/components/SectionHeading";
import { StoryCard } from "@/components/StoryCard";
import { BiasLabel } from "@/components/bits";
import { readLocation } from "@/lib/request-context";
import { pageMetadata } from "@/lib/seo";
import { OUTLETS } from "@/lib/sources";
import { getStoryFeed, localArticles, localStories } from "@/lib/stories";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale });
  return pageMetadata({ locale, path: "/local", title: t("meta.local"), description: t("local.chooseText") });
}

export default async function LocalPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations();
  const { location, detected } = await readLocation();
  const feed = await getStoryFeed();
  const stories = location ? localStories(feed, location) : [];
  const latest = location ? localArticles(feed, location) : [];
  const khmer = location === "KH" ? feed.khmerArticles : [];
  const outletsHere = location ? OUTLETS.filter((o) => o.country === location) : [];
  const name = location ? t(`locations.${location}`) : "";
  const [lead, ...rest] = stories;

  return (
    <div className="space-y-12">
      <header className="border-b border-line pb-6">
        <h1 className="display text-[2.25rem] font-semibold text-balance md:text-[3rem]">{location ? t("local.subtitle", { location: name }) : t("local.chooseTitle")}</h1>
        <p className="mt-3 max-w-2xl text-lg leading-relaxed text-muted">{t("local.chooseText")}</p>
        <div className="mt-6">
          <p className="kicker mb-3">{location ? t("local.change") : t("local.setLocation")}</p>
          <LocationPicker current={location} />
          {detected && <p className="mt-2 text-xs text-muted">{t("local.detected")}</p>}
        </div>
      </header>

      {location && (
        <section>
          <SectionHeading title={t("local.title")}>{t("local.storiesCount", { count: stories.length })}</SectionHeading>
          {!lead ? (
            <div className="empty p-10">
              <p className="font-semibold text-ink">{t("local.empty", { location: name })}</p>
              {latest.length === 0 && khmer.length === 0 && <p className="mt-2 text-sm text-muted">{t("local.emptyText")}</p>}
            </div>
          ) : (
            <div className="space-y-6">
              <StoryCard story={lead} variant="hero" />
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {rest.map((story) => (
                  <StoryCard key={story.id} story={story} />
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {location && latest.length > 0 && (
        <section>
          <SectionHeading title={t("local.latestFromOutlets", { location: name })}>{t("local.latestFromOutletsText")}</SectionHeading>
          <ul className="panel px-4 md:px-5">
            {latest.map((article) => (
              <ArticleRow key={article.id} article={article} />
            ))}
          </ul>
        </section>
      )}

      {location === "KH" && (
        <section>
          <SectionHeading title={t("local.khmerCoverage")}>{t("local.khmerCoverageText")}</SectionHeading>
          {khmer.length === 0 ? (
            <p className="empty p-8">{t("local.khmerEmpty")}</p>
          ) : (
            <ul className="panel px-4 md:px-5" lang="km">
              {khmer.map((article) => (
                <ArticleRow key={article.id} article={article} />
              ))}
            </ul>
          )}
        </section>
      )}

      {location && (
        <section>
          <SectionHeading title={t("local.outletsHere", { location: name })} />
          {outletsHere.length === 0 ? (
            <p className="text-sm text-muted">{t("local.noOutlets", { location: name })}</p>
          ) : (
            <ul className="flex flex-wrap gap-2">
              {outletsHere.map((o) => (
                <li key={o.id} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-card py-1 pr-1.5 pl-4 text-sm font-medium">
                  <a href={o.homepage} target="_blank" rel="noopener noreferrer" className="link">
                    {o.name}
                  </a>
                  <BiasLabel bias={o.bias} compact />
                </li>
              ))}
            </ul>
          )}
        </section>
      )}
    </div>
  );
}
