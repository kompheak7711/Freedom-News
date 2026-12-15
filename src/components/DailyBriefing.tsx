import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { localizedSummary, readingMinutes } from "@/lib/text";
import type { Story } from "@/lib/types";
import { StoryImage } from "./StoryCard";

/** Ground News-style "Daily Briefing" box: the day's widest-covered stories in one read. */
export async function DailyBriefing({ stories }: { stories: Story[] }) {
  const locale = await getLocale();
  const t = await getTranslations("home");
  if (stories.length === 0) return null;
  const texts = stories.map((s) => localizedSummary(s.summary, locale));
  const articles = stories.reduce((n, s) => n + s.articles.length, 0);
  const minutes = readingMinutes(texts.map((x) => `${x.headline} ${x.summary}`).join(" "));
  const [lead, ...rest] = stories;
  return (
    <div className="bezel">
      <section className="card overflow-hidden">
        <div className="flex items-baseline justify-between gap-3 border-b border-line px-5 pt-4 pb-3">
          <h2 className="kicker text-ink">{t("dailyBriefing")}</h2>
          <p className="tabular text-xs text-muted">{t("briefingStats", { stories: stories.length, articles, minutes })}</p>
        </div>
        <div className="px-5 pt-4 pb-5">
          <div className="flex gap-3.5">
            <Link href={`/story/${lead.id}`} className="story-image h-16 w-20 shrink-0 rounded-lg" tabIndex={-1} aria-hidden="true">
              <StoryImage story={lead} />
            </Link>
            <div className="min-w-0">
              <h3 className="headline text-[1.0625rem] font-semibold" lang={texts[0].lang !== locale ? texts[0].lang : undefined}>
                <Link href={`/story/${lead.id}`} className="link">
                  {texts[0].headline}
                </Link>
              </h3>
              <p className="mt-1 line-clamp-2 text-sm text-muted" lang={texts[0].lang !== locale ? texts[0].lang : undefined}>
                {texts[0].summary}
              </p>
            </div>
          </div>
          <ul className="mt-4 divide-y divide-line border-t border-line text-sm">
            {rest.map((story, i) => (
              <li key={story.id} className="flex gap-2.5 py-1">
                <span className="mt-[1.05em] inline-block h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                <Link href={`/story/${story.id}`} className="link line-clamp-2 min-h-11 py-1.5 font-medium" lang={texts[i + 1].lang !== locale ? texts[i + 1].lang : undefined}>
                  {texts[i + 1].headline}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
