import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { StoryCard } from "@/components/StoryCard";
import { isCategory } from "@/lib/categories";
import { pageMetadata } from "@/lib/seo";
import { getStoryFeed, storiesInCategory } from "@/lib/stories";

export const dynamic = "force-dynamic";

type Params = Promise<{ locale: string; slug: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isCategory(slug)) return {};
  const t = await getTranslations({ locale });
  const name = t(`categories.${slug}`);
  return pageMetadata({ locale, path: `/category/${slug}`, title: t("meta.category", { category: name }), description: t("meta.description") });
}

export default async function CategoryPage({ params }: { params: Params }) {
  const { locale, slug } = await params;
  if (!isCategory(slug)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations();
  const feed = await getStoryFeed();
  const stories = storiesInCategory(feed, slug);
  const name = t(`categories.${slug}`);
  const [lead, ...rest] = stories;

  return (
    <div className="space-y-8">
      <header className="flex flex-wrap items-end justify-between gap-3 border-b border-line pb-4">
        <h1 className="display text-[2.25rem] font-semibold text-balance md:text-[3rem]">{name}</h1>
        <p className="tabular text-sm text-muted">{t("category.count", { count: stories.length })}</p>
      </header>
      {!lead ? (
        <p className="empty p-10">{t("category.empty", { category: name })}</p>
      ) : (
        <>
          <StoryCard story={lead} variant="hero" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((story) => (
              <StoryCard key={story.id} story={story} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
