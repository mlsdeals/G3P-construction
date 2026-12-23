import type { Metadata } from "next";
import ServicePageTemplate from "@/components/ServicePageTemplate";

export const metadata: Metadata = {
  title: "Investment Property Renovation in Las Vegas",
  description:
    "Fix-and-flip and rental renovations in Las Vegas, scoped to your budget and exit and scheduled with holding costs in mind. Request an estimate.",
  alternates: { canonical: "/services/investment-property-renovation-las-vegas" },
};

export default function Page() {
  return <ServicePageTemplate slug="investment-property-renovation-las-vegas" />;
}
