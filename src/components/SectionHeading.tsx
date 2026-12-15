import type { ReactNode } from "react";
import { Link } from "@/i18n/navigation";

/** A section title under a fine rule, with an optional "view all" link. */
export function SectionHeading({
  title,
  href,
  linkLabel,
  children,
}: {
  title: string;
  href?: string;
  linkLabel?: string;
  children?: ReactNode;
}) {
  return (
    <div className="mb-5 flex flex-wrap items-end justify-between gap-x-6 gap-y-2 border-t border-ink pt-3">
      <div className="min-w-0 flex-[1_1_18rem]">
        <h2 className="display text-[1.5rem] font-semibold md:text-[1.75rem]">{title}</h2>
        {children && <p className="mt-1 max-w-2xl text-sm text-muted">{children}</p>}
      </div>
      {href && linkLabel && (
        <Link href={href} className="more-link tap shrink-0">
          <span className="link">{linkLabel}</span>
          <span className="arrow" aria-hidden="true">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </span>
        </Link>
      )}
    </div>
  );
}
