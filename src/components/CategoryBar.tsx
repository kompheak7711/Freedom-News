"use client";

import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { CATEGORIES } from "@/lib/types";

/** The horizontally scrollable section bar under the top navigation. */
export function CategoryBar() {
  const t = useTranslations("categories");
  const pathname = usePathname();
  return (
    <div className="border-t border-line">
      <nav className="container-page scroll-x gap-1 py-1.5" aria-label={t("all")}>
        {[{ href: "/", label: t("all") }, ...CATEGORIES.map((c) => ({ href: `/category/${c}`, label: t(c) }))].map(({ href, label }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              aria-current={active ? "page" : undefined}
              className={`relative inline-flex min-h-10 min-w-11 shrink-0 items-center justify-center rounded-full px-3 text-[0.8125rem] font-medium whitespace-nowrap transition-colors duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] max-md:min-h-11 ${
                active ? "bg-ink text-bg" : "text-muted hover:bg-soft hover:text-ink"
              }`}
            >
              {label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
