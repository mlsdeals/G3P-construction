"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export const navLinks = [
  { href: "/projects", label: "Projects" },
  { href: "/legacy-warranty", label: "Legacy Warranty" },
];

export default function NavLinks() {
  const pathname = usePathname();
  return navLinks.map(({ href, label }) => {
    const active = pathname.startsWith(href);
    return (
      <Link
        key={href}
        href={href}
        aria-current={active ? "page" : undefined}
        className={`relative flex min-h-[44px] items-center text-[15px] font-medium transition-colors after:absolute after:inset-x-0 after:bottom-1.5 after:h-px after:origin-left after:bg-gold after:transition-transform after:duration-300 hover:text-chrome hover:after:scale-x-100 ${
          active ? "text-chrome after:scale-x-100" : "text-silver after:scale-x-0"
        }`}
      >
        {label}
      </Link>
    );
  });
}
