import type { Metadata } from "next";
import EstimateForm from "@/components/EstimateForm";
import SectionHeading from "@/components/SectionHeading";
import TrackedLink from "@/components/TrackedLink";
import { siteConfig, teamContacts } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contact Us & Request a Project Estimate",
  description:
    "Request an estimate for your Las Vegas remodel, renovation, or investment property. Call (702) 339-2150, Monday–Saturday, 7:00 AM – 5:00 PM.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <section className="max-w-container mx-auto px-6 lg:px-10 py-20 lg:py-28">
      <div className="grid lg:grid-cols-5 gap-16">
        <div className="lg:col-span-2">
          <SectionHeading
            eyebrow="Get In Touch"
            title="Tell us about your project."
            description="Share a few details and we'll contact you to talk through scope, budget, and next steps. Prefer to talk now? Call or email us directly."
            as="h1"
          />

          <div className="mt-10 space-y-6">
            <div>
              <h3 className="text-xs font-medium tracking-[0.2em] uppercase text-ink-400">Phone</h3>
              <TrackedLink
                href={siteConfig.phoneHref}
                event="phone_click"
                className="mt-1 block text-lg text-ink-950 hover:text-gold-700"
              >
                {siteConfig.phone}
              </TrackedLink>
            </div>
            <div>
              <h3 className="text-xs font-medium tracking-[0.2em] uppercase text-ink-400">Email</h3>
              <ul className="mt-2 space-y-3">
                {teamContacts.map((contact) => (
                  <li key={contact.email}>
                    <p className="text-sm text-ink-600">{contact.name}</p>
                    <TrackedLink
                      href={`mailto:${contact.email}`}
                      event="email_click"
                      className="block break-words text-lg text-ink-950 hover:text-gold-700"
                    >
                      {contact.email}
                    </TrackedLink>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xs font-medium tracking-[0.2em] uppercase text-ink-400">Hours</h3>
              <p className="mt-1 text-ink-700">{siteConfig.hours}</p>
            </div>
            <div>
              <h3 className="text-xs font-medium tracking-[0.2em] uppercase text-ink-400">Service Area</h3>
              <p className="mt-1 text-ink-700 leading-relaxed">
                {siteConfig.serviceAreas.join(", ")}, and surrounding Las Vegas Valley communities.
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-3 border border-ink-100 p-8 sm:p-10 bg-paper-50">
          <EstimateForm />
        </div>
      </div>
    </section>
  );
}
