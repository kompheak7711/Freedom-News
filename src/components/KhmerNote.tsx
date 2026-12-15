import { getTranslations } from "next-intl/server";

/** Shown to Khmer readers when a story has English text only. */
export async function KhmerNote({ compact = false }: { compact?: boolean }) {
  const t = await getTranslations("story");
  return (
    <p className={`inline-flex items-start gap-2 rounded-xl border border-dashed border-muted/50 bg-soft px-3 py-1.5 text-xs text-muted ${compact ? "" : "mb-3"}`}>
      <svg className="mt-[0.3em] shrink-0" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z" />
      </svg>
      <span>
        {t("khmerMissing")}
        {!compact && ` · ${t("showingEnglish")}`}
      </span>
    </p>
  );
}
