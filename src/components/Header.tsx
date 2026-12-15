import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { CategoryBar } from "./CategoryBar";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { MobileMenu } from "./MobileMenu";
import { NavLinks } from "./NavLinks";
import { SearchForm } from "./SearchForm";
import { SignInButton } from "./SignInButton";

export async function Header() {
  const t = await getTranslations("nav");
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-card">
      <div className="container-page flex h-14 items-center gap-2 sm:gap-3 md:h-16">
        <MobileMenu />
        <Link href="/" className="wordmark tap ml-1 md:ml-0" aria-label="Freedom News" lang="en">
          Freedom <em>News</em>
        </Link>
        <nav className="ml-6 hidden md:block" aria-label={t("menu")}>
          <NavLinks />
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <div className="hidden lg:block">
            <SearchForm compact />
          </div>
          <Link href="/search" className="btn btn-icon lg:hidden" aria-label={t("search")}>
            <SearchIcon />
          </Link>
          <div className="hidden sm:block">
            <LanguageSwitcher />
          </div>
          <SignInButton />
        </div>
      </div>
      <CategoryBar />
    </header>
  );
}

export function SearchIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </svg>
  );
}
