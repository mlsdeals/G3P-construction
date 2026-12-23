import Link from "next/link";
import { ReactNode } from "react";
import Arrow from "./Arrow";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
};

export default function CTAButton({ href, children, variant = "primary", className = "" }: Props) {
  const primary = variant === "primary";
  return (
    <Link href={href} className={`btn min-h-[56px] ${primary ? "btn-gold" : "btn-outline"} ${className}`}>
      {children}
      {primary && <Arrow />}
    </Link>
  );
}
