"use client";

import { useLocale, useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { Link } from "@/i18n/navigation";
import { CATEGORIES } from "@/lib/types";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { NavLinks } from "./NavLinks";

export function MobileMenu() {
  const t = useTranslations();
  const locale = useLocale();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    // Escape closes the menu, so it works with the keyboard alone.
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    if (open) window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        className="btn btn-icon border-transparent bg-transparent"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? t("nav.closeMenu") : t("nav.menu")}
        onClick={() => setOpen((v) => !v)}
      >
        <span className="burger" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
      </button>
      {open && (
        <div id="mobile-menu" className="menu-panel fixed inset-x-0 top-14 bottom-0 z-50 overflow-y-auto border-t border-line bg-card px-4 pt-4 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
          <form action={`/${locale}/search`} method="get" role="search" className="menu-item mb-2 flex gap-2" onSubmit={() => setOpen(false)}>
            <input
              name="q"
              type="search"
              placeholder={t("nav.searchPlaceholder")}
              aria-label={t("nav.search")}
              className="h-12 min-w-0 flex-1 rounded-full border border-line bg-bg px-4 text-base placeholder:text-muted"
            />
            <button type="submit" className="btn btn-primary h-12 px-5">
              {t("nav.search")}
            </button>
          </form>
          <NavLinks vertical onNavigate={() => setOpen(false)} />
          <h2 className="kicker mt-6 mb-3">{t("footer.sections")}</h2>
          <ul className="flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <li key={c}>
                <Link href={`/category/${c}`} className="chip min-h-11 px-4 text-sm" onClick={() => setOpen(false)}>
                  {t(`categories.${c}`)}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="mt-6 border-t border-line text-sm">
            <li>
              <Link href="/sources" className="link flex min-h-12 items-center font-semibold" onClick={() => setOpen(false)}>
                {t("nav.sources")}
              </Link>
            </li>
          </ul>
          <div className="mt-2 border-t border-line pt-5">
            <p className="kicker mb-3">{t("nav.language")}</p>
            <LanguageSwitcher />
          </div>
        </div>
      )}
    </div>
  );
}
