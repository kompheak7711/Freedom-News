import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

export default async function NotFound() {
  const t = await getTranslations("story");
  return (
    <div className="mx-auto max-w-xl py-12 [text-align:center] md:py-20">
      <span className="mx-auto mb-6 block h-px w-16 bg-accent" aria-hidden="true" />
      <h1 className="display text-[2.25rem] font-semibold text-balance md:text-[2.75rem]">{t("notFound")}</h1>
      <p className="mx-auto mt-3 max-w-md leading-relaxed text-muted">{t("notFoundText")}</p>
      <Link href="/" className="btn btn-primary mt-8 h-12 px-6">
        {t("backHome")}
      </Link>
    </div>
  );
}
