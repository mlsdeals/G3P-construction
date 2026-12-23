import type { Metadata } from "next";
import { redirect } from "next/navigation";
import type { SearchParams } from "@/lib/warranty";

export const metadata: Metadata = {
  title: "Property Portal Login",
  robots: { index: false, follow: false },
};

// The login form lives on /legacy-warranty. This keeps the obvious URL working
// and carries over any login state (error, activate, username).
export default function LegacyWarrantyLoginPage({ searchParams }: { searchParams: SearchParams }) {
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(searchParams)) {
    for (const item of [value ?? []].flat()) query.append(key, item);
  }
  redirect(`/legacy-warranty${query.size ? `?${query}` : ""}#portal-login`);
}
