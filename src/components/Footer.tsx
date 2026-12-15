import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { OUTLETS } from "@/lib/sources";
import { CATEGORIES } from "@/lib/types";
import { LanguageSwitcher } from "./LanguageSwitcher";

export async function Footer() {
  const t = await getTranslations();
  return (
    <footer className="mt-16 border-t border-line bg-card md:mt-24">
      <div className="container-page grid gap-10 py-12 md:grid-cols-12 md:py-16">
        <div className="md:col-span-4">
          <p className="wordmark text-[1.75rem]" lang="en">
            Freedom <em>News</em>
          </p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">{t("footer.tagline")}</p>
          <div className="mt-6">
            <p className="kicker mb-2">{t("footer.language")}</p>
            <LanguageSwitcher />
          </div>
        </div>
        <div className="md:col-span-2">
          <h2 className="kicker mb-3">{t("footer.sections")}</h2>
          <ul className="grid grid-cols-2 text-sm md:grid-cols-1">
            {CATEGORIES.map((c) => (
              <li key={c}>
                <Link href={`/category/${c}`} className="link flex min-h-11 items-center md:min-h-9">
                  {t(`categories.${c}`)}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-2">
          <h2 className="kicker mb-3">{t("footer.pages")}</h2>
          <ul className="grid grid-cols-2 text-sm md:grid-cols-1">
            <li><Link href="/" className="link flex min-h-11 items-center md:min-h-9">{t("nav.home")}</Link></li>
            <li><Link href="/for-you" className="link flex min-h-11 items-center md:min-h-9">{t("nav.forYou")}</Link></li>
            <li><Link href="/local" className="link flex min-h-11 items-center md:min-h-9">{t("nav.local")}</Link></li>
            <li><Link href="/blindspot" className="link flex min-h-11 items-center md:min-h-9">{t("nav.blindspot")}</Link></li>
            <li><Link href="/search" className="link flex min-h-11 items-center md:min-h-9">{t("nav.search")}</Link></li>
            <li><Link href="/sources" className="link flex min-h-11 items-center md:min-h-9">{t("nav.sources")}</Link></li>
          </ul>
        </div>
        <div className="md:col-span-4">
          <h2 className="kicker mb-3">{t("footer.howItWorks")}</h2>
          <p className="text-sm leading-relaxed text-muted">{t("footer.howItWorksText", { outlets: OUTLETS.length })}</p>
          <p className="mt-3 text-sm leading-relaxed text-muted">{t("footer.ratingsNote")}</p>
          <a
            href="https://github.com/kompheak7711/Freedom-News"
            className="more-link link mt-3 inline-flex min-h-11 items-center"
            target="_blank"
            rel="noopener noreferrer"
          >
            {t("footer.github")}
          </a>
        </div>
      </div>
      <div className="border-t border-line">
        <p className="container-page py-5 text-xs text-muted">{t("footer.copyright", { year: new Date().getFullYear() })}</p>
      </div>
    </footer>
  );
}
