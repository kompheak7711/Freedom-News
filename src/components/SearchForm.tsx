import { getLocale, getTranslations } from "next-intl/server";

/** Plain GET form so search works without JavaScript. */
export async function SearchForm({ compact = false, query = "" }: { compact?: boolean; query?: string }) {
  const locale = await getLocale();
  const t = await getTranslations("search");
  const tNav = await getTranslations("nav");
  return (
    <form action={`/${locale}/search`} method="get" role="search" className={`flex items-center gap-2 ${compact ? "" : "w-full"}`}>
      <label className="sr-only" htmlFor={compact ? "q-compact" : "q"}>
        {t("title")}
      </label>
      <input
        id={compact ? "q-compact" : "q"}
        name="q"
        type="search"
        defaultValue={query}
        placeholder={compact ? tNav("searchShort") : t("placeholder")}
        className={`min-w-0 rounded-full border border-line bg-bg px-4 text-sm transition-colors duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] placeholder:text-muted hover:border-muted focus:border-muted ${compact ? "h-10 w-56" : "h-12 flex-1 text-base"}`}
      />
      <button type="submit" className={`btn ${compact ? "h-10 px-4" : "btn-primary h-12 px-6"}`}>
        {t("button")}
      </button>
    </form>
  );
}
