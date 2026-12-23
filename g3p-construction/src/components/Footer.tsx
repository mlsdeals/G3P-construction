import Link from "next/link";
import { getPublicLicense, siteConfig } from "@/lib/site-config";

export default function Footer() {
  // Null until a real number replaces the TODO value in site-config.ts.
  const license = getPublicLicense();
  const link = "hover:text-gold-400 transition-colors";

  return (
    <footer className="bg-ink-950 text-ink-200">
      <div className="max-w-container mx-auto px-6 lg:px-10 py-12">
        <div className="flex flex-col md:flex-row md:justify-between gap-9">
          <div>
            <div className="font-display text-lg tracking-wide text-paper-50">
              G3P <span className="text-gold-400">CONSTRUCTION</span>
            </div>
            <p className="mt-2 text-xs tracking-[0.1em] uppercase text-gold-400">{siteConfig.tagline}</p>
          </div>

          <ul className="space-y-2.5 text-sm">
            <li><Link href="/projects" className={link}>Projects</Link></li>
            <li><Link href="/legacy-warranty" className={link}>Legacy Warranty</Link></li>
          </ul>

          <ul className="space-y-2.5 text-sm">
            <li><a href={siteConfig.phoneHref} className={link}>{siteConfig.phone}</a></li>
            <li><a href={`mailto:${siteConfig.email}`} className={link}>{siteConfig.email}</a></li>
            <li>{siteConfig.hours}</li>
            <li>{siteConfig.address.addressLocality}, {siteConfig.address.addressRegion}</li>
          </ul>
        </div>

        <div className="mt-10 pt-6 border-t border-ink-800 flex flex-col sm:flex-row sm:justify-between gap-3 text-xs text-ink-400">
          <p>© {new Date().getFullYear()} G3P Construction. All rights reserved.{license && ` NV License #${license}.`}</p>
          <div className="flex gap-5">
            <Link href="/privacy" className={link}>Privacy Policy</Link>
            <Link href="/terms" className={link}>Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
