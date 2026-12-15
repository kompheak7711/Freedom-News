"use client";

import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";

const ITEMS = [
  { href: "/", key: "home" },
  { href: "/for-you", key: "forYou" },
  { href: "/local", key: "local" },
  { href: "/blindspot", key: "blindspot" },
] as const;

export function NavLinks({ vertical = false, onNavigate }: { vertical?: boolean; onNavigate?: () => void }) {
  const t = useTranslations("nav");
  const pathname = usePathname();
  return (
    <ul className={vertical ? "flex flex-col" : "flex items-center gap-1"}>
      {ITEMS.map(({ href, key }) => {
        const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
        return (
          <li key={key} className={vertical ? "menu-item border-b border-line" : undefined}>
            <Link
              href={href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={
                vertical
                  ? `display flex min-h-14 items-center justify-between text-[1.375rem] font-medium ${active ? "text-ink" : "text-ink/80"}`
                  : `relative block rounded-full px-3 py-2 text-sm font-medium transition-colors duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                      active ? "text-ink" : "text-muted hover:text-ink"
                    }`
              }
            >
              {t(key)}
              {vertical ? (
                active && <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              ) : (
                active && <span className="absolute inset-x-3 -bottom-[1px] h-[2px] rounded-full bg-ink" aria-hidden="true" />
              )}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
