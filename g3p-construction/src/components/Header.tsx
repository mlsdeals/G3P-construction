import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import Logo from "./Logo";
import MobileMenu from "./MobileMenu";
import NavLinks from "./NavLinks";
import TrackedLink from "./TrackedLink";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/15 bg-[#050505]/80 backdrop-blur-xl">
      <div className="shell flex h-16 items-center justify-between lg:grid lg:h-[76px] lg:grid-cols-[1fr_auto_1fr]">
        <Link href="/" className="flex min-h-[44px] items-center gap-4 justify-self-start">
          <Logo className="h-[26px] w-auto lg:h-7" />
          <span aria-hidden="true" className="hidden font-mono text-[10px] uppercase tracking-[0.3em] text-gold xl:block">
            Construction
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-10 lg:flex">
          <NavLinks />
        </nav>

        <div className="hidden items-center gap-6 justify-self-end lg:flex">
          <TrackedLink href={siteConfig.phoneHref} event="phone_click" className="tap font-mono text-sm text-silver">
            {siteConfig.phone}
          </TrackedLink>
          <Link href="/#estimate" className="btn btn-gold min-h-[44px] px-5 text-[15px]">Request Estimate</Link>
        </div>

        <div className="flex items-center gap-2.5 lg:hidden">
          <Link href="/#estimate" className="btn btn-gold min-h-[44px] px-5 text-[15px]">Estimate</Link>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
