import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { dominantSide, outletCount } from "@/lib/coverage";
import { localizedSummary } from "@/lib/text";
import type { Story } from "@/lib/types";
import { BlindspotBadge, CategoryTag, TimeAgo } from "./bits";
import { CoverageBar } from "./CoverageBar";

export type CardVariant = "hero" | "grid" | "row" | "compact";

export function StoryImage({ story, className = "" }: { story: Story; className?: string }) {
  if (story.imageUrl) {
    return (
      // Publisher images come from dozens of hosts, so they are served as-is.
      // eslint-disable-next-line @next/next/no-img-element
      <img src={story.imageUrl} alt="" loading="lazy" className={`h-full w-full object-cover ${className}`} />
    );
  }
  return (
    <div className={`placeholder placeholder-${story.category} flex h-full w-full items-end p-3 ${className}`} aria-hidden="true">
      <span className="font-serif text-4xl leading-none font-medium italic" lang="en">{story.category.slice(0, 1).toUpperCase()}</span>
    </div>
  );
}

export async function StoryCard({ story, variant = "grid", rank }: { story: Story; variant?: CardVariant; rank?: number }) {
  const locale = await getLocale();
  const t = await getTranslations();
  const text = localizedSummary(story.summary, locale);
  const href = `/story/${story.id}`;
  const dominant = dominantSide(story.coverage);
  const sources = outletCount(story.coverage);
  const lang = text.lang !== locale ? text.lang : undefined;
  const region = story.regions[0];

  const meta = (
    <div className="flex flex-wrap items-center gap-x-2 gap-y-1.5 text-xs text-muted">
      <CategoryTag category={story.category} small />
      {region && <span className="font-medium text-ink">{t(`locations.${region}` as "locations.KH")}</span>}
      <span aria-hidden="true" className="text-line">/</span>
      <TimeAgo iso={story.lastUpdated} />
      {story.blindspot && <BlindspotBadge side={story.blindspot} small />}
      {text.fallback && (
        <span className="chip text-[10px] uppercase" title={t("story.khmerMissing")} lang="en">
          EN
        </span>
      )}
    </div>
  );

  const coverageLine = (
    <p className="tabular text-xs text-muted">
      {dominant
        ? `${t("coverage.sources", { count: sources })} · ${t("coverage.dominant", { pct: dominant.pct, side: t(`bias.${dominant.side}`).toLowerCase() })}`
        : t("coverage.sources", { count: sources })}
    </p>
  );

  if (variant === "hero") {
    return (
      <div className="bezel lift">
        <article className="card overflow-hidden md:grid md:grid-cols-12">
          <Link href={href} className="story-image aspect-[16/9] md:col-span-6 md:aspect-auto md:min-h-[22rem]" tabIndex={-1} aria-hidden="true">
            <StoryImage story={story} />
          </Link>
          <div className="flex flex-col gap-3 p-5 md:col-span-6 md:p-7">
            {meta}
            <h2 className="headline text-[1.75rem] font-semibold text-balance md:text-[2rem] xl:text-[2.25rem]" lang={lang}>
              <Link href={href} className="link">
                {text.headline}
              </Link>
            </h2>
            <p className="line-clamp-3 text-[0.9375rem] leading-relaxed text-muted md:text-base" lang={lang}>
              {text.summary}
            </p>
            <div className="mt-auto space-y-2 pt-3">
              <CoverageBar coverage={story.coverage} size="md" />
              {coverageLine}
            </div>
          </div>
        </article>
      </div>
    );
  }

  if (variant === "row") {
    return (
      <article className="lift flex items-start gap-3 border-b border-line py-3.5 last:border-b-0">
        {rank !== undefined && <span className="tabular w-6 shrink-0 font-serif text-xl leading-6 font-medium text-muted">{rank}</span>}
        <div className="min-w-0 flex-1">
          <h3 className="headline text-[1.0625rem] font-semibold" lang={lang}>
            <Link href={href} className="link">
              {text.headline}
            </Link>
          </h3>
          <div className="mt-1 flex flex-wrap items-center gap-2">
            {coverageLine}
            {story.blindspot && <BlindspotBadge side={story.blindspot} small />}
          </div>
        </div>
        <Link href={href} className="story-image hidden h-16 w-24 shrink-0 rounded-lg sm:block" tabIndex={-1} aria-hidden="true">
          <StoryImage story={story} />
        </Link>
      </article>
    );
  }

  if (variant === "compact") {
    return (
      <article className="card lift flex gap-3 p-3">
        <Link href={href} className="story-image h-20 w-28 shrink-0 rounded-lg" tabIndex={-1} aria-hidden="true">
          <StoryImage story={story} />
        </Link>
        <div className="min-w-0 flex-1">
          {meta}
          <h3 className="headline mt-1.5 line-clamp-2 text-[0.9375rem] font-semibold" lang={lang}>
            <Link href={href} className="link">
              {text.headline}
            </Link>
          </h3>
          <div className="mt-2">
            <CoverageBar coverage={story.coverage} size="sm" showUnrated={false} />
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="card lift flex flex-col overflow-hidden">
      <Link href={href} className="story-image m-1.5 mb-0 aspect-[16/9] rounded-[0.75rem]" tabIndex={-1} aria-hidden="true">
        <StoryImage story={story} />
      </Link>
      <div className="flex flex-1 flex-col gap-2.5 p-4 pt-3.5">
        {meta}
        <h3 className="headline text-[1.1875rem] font-semibold" lang={lang}>
          <Link href={href} className="link">
            {text.headline}
          </Link>
        </h3>
        <div className="mt-auto space-y-1.5 pt-3">
          <CoverageBar coverage={story.coverage} size="sm" />
          {coverageLine}
        </div>
      </div>
    </article>
  );
}
