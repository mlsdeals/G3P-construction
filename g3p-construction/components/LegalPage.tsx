import { ReactNode } from "react";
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
    <article className="max-w-3xl mx-auto px-6 lg:px-10 py-20 lg:py-28">
      <h1 className="font-display text-4xl text-ink-950">{title}</h1>
      <p className="mt-4 text-sm text-ink-400">Last updated: {updated}</p>
      <div className="mt-10 space-y-10 text-ink-700 leading-relaxed">{children}</div>
    </article>
  );
}

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="font-display text-2xl text-ink-950">{title}</h2>
      <div className="mt-4 space-y-4">{children}</div>
    </section>
  );
}

export function LegalContact() {
  const linkClass = "text-gold-700 hover:text-gold-600 break-words";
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
