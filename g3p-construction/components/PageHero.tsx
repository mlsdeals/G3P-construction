import Link from "next/link";
import { ReactNode } from "react";

type Props = {
  eyebrow: string;
  title: string;
  description?: string;
  /** Parent pages, in order. */
  crumbs?: { href: string; label: string }[];
  children?: ReactNode;
};

/** Opening section shared by every inner page. */
export default function PageHero({ eyebrow, title, description, crumbs, children }: Props) {
  return (
    <section>
      <div className="shell pb-12 pt-8 sm:pb-16 sm:pt-14 lg:pb-20 lg:pt-20">
        {crumbs && (
          <nav aria-label="Breadcrumb" className="label mb-4 flex flex-wrap items-center gap-x-3">
            {crumbs.map((crumb, i) => (
              <span key={crumb.href} className="flex items-center gap-3">
                {i > 0 && <span aria-hidden="true" className="text-brushed">/</span>}
                <Link href={crumb.href} className="tap">{crumb.label}</Link>
              </span>
            ))}
          </nav>
        )}
        <p className="eyebrow rise">{eyebrow}</p>
        <h1 className="rise mt-5 max-w-4xl break-words text-[2.6rem] leading-[0.96] sm:text-6xl lg:text-7xl" style={{ "--i": 1 } as React.CSSProperties}>
          {title}
        </h1>
        {description && (
          <p className="rise mt-6 max-w-xl text-lg leading-relaxed text-silver" style={{ "--i": 2 } as React.CSSProperties}>
            {description}
          </p>
        )}
        {children}
      </div>
      <div className="rule" />
    </section>
  );
}
