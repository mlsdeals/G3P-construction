import type { Metadata } from "next";
import ServicePageTemplate from "@/components/ServicePageTemplate";

export const metadata: Metadata = {
  title: "Home Remodeling in Las Vegas: Kitchens, Baths & More",
  description:
    "Kitchen, bathroom, interior, and whole-home remodeling in Las Vegas, with scope, budget, and selections settled before demolition. Request an estimate.",
  alternates: { canonical: "/services/home-remodeling-las-vegas" },
};

export default function Page() {
  return <ServicePageTemplate slug="home-remodeling-las-vegas" />;
}
