import type { Metadata } from "next";
import SectionHeading from "@/components/SectionHeading";
import ServiceCard from "@/components/ServiceCard";
import CTAButton from "@/components/CTAButton";
import { services } from "@/lib/services-data";

export const metadata: Metadata = {
  title: "Construction & Remodeling Services in Las Vegas",
  description:
    "General contracting, home remodeling, and investment property renovation across the Las Vegas Valley. See how G3P works and request a project estimate.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <section className="border-b border-chrome/[0.14] py-20">
        <div className="shell">
          <p className="eyebrow mb-5">Services</p>
          <h1 className="font-display text-4xl sm:text-5xl max-w-2xl">
            Remodel, renovate, or build with one accountable team.
          </h1>
          <p className="mt-6 max-w-xl text-silver leading-relaxed">
            Choose the service closest to your project to see what&rsquo;s included, how we run
            the work, and answers to common questions.
          </p>
        </div>
      </section>

      <section className="shell py-16 sm:py-20 lg:py-24">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service, i) => (
            <ServiceCard key={service.slug} service={service} index={i} />
          ))}
        </div>
      </section>

      <section className="border-y border-chrome/[0.14] bg-carbon/70 py-20">
        <div className="shell flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <SectionHeading
            title="Not sure which service fits your project?"
            description="Tell us about the property and what you want to accomplish. We'll help you find the right starting point."
          />
          <CTAButton href="/contact">Request a Project Estimate</CTAButton>
        </div>
      </section>
    </>
  );
}
