"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import Arrow from "./Arrow";
import Logo from "./Logo";
import { navLinks } from "./NavLinks";
import TrackedLink from "./TrackedLink";

const circle = "flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-chrome/[0.28] bg-carbon text-chrome";

export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDivElement>(null);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const button = trigger.current;

    // <html> is the page's scroll container (see globals.css), so lock it there.
    document.documentElement.style.overflow = "hidden";
    dialog.current?.querySelector("button")?.focus();

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") return close();
      if (e.key !== "Tab" || !dialog.current) return;
      // Keep keyboard focus inside the menu.
      const items = dialog.current.querySelectorAll<HTMLElement>("a, button");
      const edge = e.shiftKey ? items[0] : items[items.length - 1];
      if (document.activeElement === edge) {
        e.preventDefault();
        (e.shiftKey ? items[items.length - 1] : items[0]).focus();
      }
    }
    // Rotating to a desktop width hides the menu, so release the scroll lock too.
    const desktop = window.matchMedia("(min-width: 1024px)");
    document.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", close);
    return () => {
      document.documentElement.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", close);
      button?.focus({ preventScroll: true });
    };
  }, [open]);

  return (
    <>
      <button ref={trigger} type="button" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)} className={circle}>
        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
      </button>

      {/* The header's backdrop blur would trap a fixed child inside the header
          box, so the drawer renders into <body>. */}
      {open &&
        createPortal(
          <div
            ref={dialog}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fade fixed inset-0 z-[100] flex flex-col overflow-y-auto overscroll-contain bg-obsidian/90 backdrop-blur-2xl lg:hidden"
          >
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(90%_50%_at_100%_0%,rgba(200,165,106,0.2),transparent)]" />
            <div className="shell relative flex h-16 shrink-0 items-center justify-between border-b border-white/15">
              <Link href="/" onClick={close} className="flex min-h-[44px] items-center">
                <Logo className="h-[26px] w-auto" />
              </Link>
              <button type="button" aria-label="Close menu" onClick={close} className={circle}>
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>

            <nav aria-label="Mobile" className="shell relative pt-6">
              {navLinks.map((link, i) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={close}
                  className="rise flex min-h-[104px] items-center gap-5 border-b border-chrome/[0.14] active:text-gold-light"
                  style={{ "--i": i + 1 } as React.CSSProperties}
                >
                  <span className="font-mono text-xs text-gold">{String(i + 1).padStart(2, "0")}</span>
                  <span className="flex-1 text-[2.5rem] font-bold uppercase leading-[0.95] tracking-display text-chrome">
                    {link.label}
                  </span>
                  <Arrow className="text-gold" />
                </Link>
              ))}
            </nav>

            <div className="shell rise relative mt-auto space-y-3 pb-10 pt-10" style={{ "--i": 4 } as React.CSSProperties}>
              <TrackedLink href={siteConfig.phoneHref} event="phone_click" className="btn btn-outline min-h-[60px] w-full font-mono">
                {siteConfig.phone}
              </TrackedLink>
              <Link href="/#estimate" onClick={close} className="btn btn-gold min-h-[60px] w-full text-lg">
                Request Estimate <Arrow />
              </Link>
              <p className="label pt-4 text-center">{siteConfig.hoursShort}</p>
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
