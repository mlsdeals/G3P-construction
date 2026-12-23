import type { Metadata } from "next";
import ServicePageTemplate from "@/components/ServicePageTemplate";

export const metadata: Metadata = {
  title: "General Contracting in Las Vegas",
  description:
    "General contracting for Las Vegas homes: scheduling, permits, subcontractor coordination, and quality control managed by one accountable team.",
  alternates: { canonical: "/services/general-contracting-las-vegas" },
};

export default function Page() {
  return <ServicePageTemplate slug="general-contracting-las-vegas" />;
}
