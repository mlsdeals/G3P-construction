import type { Metadata } from "next";
import CTAButton from "@/components/CTAButton";
import SectionHeading from "@/components/SectionHeading";
import TrackedLink from "@/components/TrackedLink";
import { siteConfig, teamContacts } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "About Our Las Vegas Construction Team",
  description:
    "Meet G3P Construction, a Las Vegas construction and renovation company built on quality, integrity, and results for homeowners and investors.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <section className="bg-ink-950 text-paper-50 py-20">
        <div className="max-w-container mx-auto px-6 lg:px-10">
          <p className="text-xs font-medium tracking-[0.28em] uppercase text-gold-400 mb-5">About G3P</p>
          <h1 className="font-display text-4xl sm:text-5xl max-w-2xl">
            How a project gets built matters.
          </h1>
          <p className="mt-6 max-w-xl text-ink-200 leading-relaxed">
            G3P Construction helps Las Vegas homeowners and real estate investors renovate
            with a clear plan, honest communication, and one team accountable for the work.
          </p>
        </div>
      </section>

      <section className="max-w-container mx-auto px-6 lg:px-10 py-16 sm:py-20 lg:py-24 grid lg:grid-cols-3 gap-14">
        <div>
          <SectionHeading eyebrow="Quality" title="The standard" />
          <p className="mt-5 text-sm leading-relaxed text-ink-600">
            Good finishes start with what&rsquo;s behind them. We choose materials and methods
            for real, everyday use, and we check the work as it&rsquo;s being built.
          </p>
        </div>
        <div>
          <SectionHeading eyebrow="Integrity" title="How we operate" />
          <p className="mt-5 text-sm leading-relaxed text-ink-600">
            You get a written scope, an honest estimate, and a chance to approve any change
            before it&rsquo;s built. When something comes up, you hear it from us.
          </p>
        </div>
        <div>
          <SectionHeading eyebrow="Results" title="What you get" />
          <p className="mt-5 text-sm leading-relaxed text-ink-600">
            Your goal defines the job. That could be a home you&rsquo;re proud to live in or an
            investment property that&rsquo;s ready to sell or lease.
          </p>
        </div>
      </section>

      <section className="bg-paper-100 py-20">
        <div className="max-w-container mx-auto px-6 lg:px-10 max-w-2xl">
          <SectionHeading eyebrow="Our Team" title="Talk directly with our team." />
          <p className="mt-6 text-ink-600 leading-relaxed">
            Have a question about a remodel, a rental, or your next flip? Email Ashton,
            Josh, or Daniel, or call{" "}
            <TrackedLink
              href={siteConfig.phoneHref}
              event="phone_click"
              className="text-gold-700 hover:text-gold-600"
            >
              {siteConfig.phone}
            </TrackedLink>
            . We&rsquo;re available {siteConfig.hours}.
          </p>
          <ul className="mt-8 space-y-4">
            {teamContacts.map((contact) => (
              <li key={contact.email}>
                <h3 className="font-display text-lg text-ink-950">{contact.name}</h3>
                <TrackedLink
                  href={`mailto:${contact.email}`}
                  event="email_click"
                  className="break-words text-sm text-gold-700 hover:text-gold-600"
                >
                  {contact.email}
                </TrackedLink>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-20 text-center">
        <div className="max-w-container mx-auto px-6 lg:px-10">
          <h2 className="font-display text-3xl sm:text-4xl max-w-xl mx-auto">
            Let&rsquo;s talk about your project.
          </h2>
          <div className="mt-8">
            <CTAButton href="/contact">Request a Project Estimate</CTAButton>
          </div>
        </div>
      </section>
    </>
  );
}
