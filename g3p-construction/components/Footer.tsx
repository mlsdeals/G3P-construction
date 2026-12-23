import Link from "next/link";
import { getPublicLicense, siteConfig } from "@/lib/site-config";
import Logo from "./Logo";

// textLength pins each line to the full width of its box at any screen size.
function Wordmark() {
  const chrome = (id: string) => (
    <linearGradient id={id} x1="0" y1="0" x2="1" y2="0.35">
      <stop offset="0" stopColor="#F4F5F6" />
      <stop offset="0.35" stopColor="#C5C9CE" />
      <stop offset="0.7" stopColor="#777D84" />
      <stop offset="1" stopColor="#D9DCE0" />
    </linearGradient>
  );
  const text = "font-display font-bold tracking-normal";
  return (
    <>
      <p className="sr-only">{siteConfig.name}</p>
      {/* Phones: two stacked lines so the letters stay huge. */}
      <svg aria-hidden="true" viewBox="0 0 1000 540" className="block w-full md:hidden">
        <defs>{chrome("chrome-stacked")}</defs>
        <g fill="url(#chrome-stacked)" className={text}>
          <text x="-28" y="400" fontSize="555" textLength="1040" lengthAdjust="spacingAndGlyphs">G3P</text>
          <text x="-7" y="537" fontSize="139" textLength="1015" lengthAdjust="spacingAndGlyphs">CONSTRUCTION</text>
        </g>
      </svg>
      <svg aria-hidden="true" viewBox="0 0 1000 82" className="hidden w-full md:block">
        <defs>{chrome("chrome-line")}</defs>
        <text x="-5" y="79" fontSize="107.4" textLength="1012" lengthAdjust="spacingAndGlyphs" fill="url(#chrome-line)" className={text}>
          G3P CONSTRUCTION
        </text>
      </svg>
    </>
  );
}

export default function Footer() {
  // Null until a real number replaces the TODO value in site-config.ts.
  const license = getPublicLicense();
  const { address } = siteConfig;

  return (
    <footer className="relative">
      <div className="rule" />
      <div className="bg-gradient-to-b from-transparent to-carbon">
        <div className="shell pb-10 pt-16 sm:pt-24">
          <Wordmark />
          <p className="mt-7 font-mono text-[13px] uppercase leading-relaxed tracking-mono text-silver sm:text-base">
            {siteConfig.tagline}
          </p>

          <div className="mt-12 grid gap-10 border-t border-chrome/20 pt-10 md:grid-cols-[1.6fr_1fr_1fr]">
            <div>
              <Logo className="h-8 w-auto" />
              <p className="mt-5 max-w-xs leading-relaxed text-muted">
                Remodeling and renovation for Las Vegas homeowners and investors.
              </p>
            </div>
            <nav aria-label="Footer">
              <p className="label font-bold">Navigate</p>
              <ul className="mt-2 text-[17px]">
                <li><Link href="/projects" className="tap">Projects</Link></li>
                <li><Link href="/legacy-warranty" className="tap">Legacy Warranty</Link></li>
              </ul>
            </nav>
            <div>
              <p className="label font-bold">Contact</p>
              <ul className="mt-2 text-[17px]">
                <li><a href={siteConfig.phoneHref} className="tap">{siteConfig.phone}</a></li>
                <li><a href={`mailto:${siteConfig.email}`} className="tap">{siteConfig.email}</a></li>
                <li className="pt-2 text-sm leading-relaxed text-muted">
                  {siteConfig.hoursShort}
                  <br />
                  {address.addressLocality}, {address.addressRegion}
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-1 font-mono text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {new Date().getFullYear()} {siteConfig.name}
              {license && ` · NV License #${license}`}
            </p>
            <div className="flex gap-7">
              <Link href="/privacy" className="tap">Privacy</Link>
              <Link href="/terms" className="tap">Terms</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
