import { ReactNode } from "react";
import PageHero from "./PageHero";
import { siteConfig } from "@/lib/site-config";

// Shared layout for /privacy and /terms.
export default function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: ReactNode;
}) {
  return (
    <article>
      <PageHero eyebrow={`Last updated: ${updated}`} title={title} />
      <div className="shell py-12 sm:py-20">
        <div className="max-w-3xl space-y-12 text-[17px] leading-relaxed text-silver [&_strong]:text-chrome [&_li]:marker:text-gold">
          {children}
        </div>
      </div>
    </article>
  );
}

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="text-2xl leading-tight sm:text-3xl">{title}</h2>
      <div className="mt-4 space-y-4">{children}</div>
    </section>
  );
}

export function LegalContact() {
  const linkClass = "link inline-flex min-h-[44px] items-center break-words";
  return (
    <p>
      {siteConfig.name}
      <br />
      {siteConfig.address.addressLocality}, {siteConfig.address.addressRegion}
      <br />
      Phone: <a href={siteConfig.phoneHref} className={linkClass}>{siteConfig.phone}</a>
      <br />
      Email: <a href={`mailto:${siteConfig.email}`} className={linkClass}>{siteConfig.email}</a>
    </p>
  );
}
