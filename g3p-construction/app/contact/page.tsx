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
    <section className="shell py-20 lg:py-28">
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
              <h3 className="label">Phone</h3>
              <TrackedLink
                href={siteConfig.phoneHref}
                event="phone_click"
                className="tap text-lg text-chrome hover:text-gold-light"
              >
                {siteConfig.phone}
              </TrackedLink>
            </div>
            <div>
              <h3 className="label">Email</h3>
              <ul className="mt-2 space-y-3">
                {teamContacts.map((contact) => (
                  <li key={contact.email}>
                    <p className="text-sm text-silver">{contact.name}</p>
                    <TrackedLink
                      href={`mailto:${contact.email}`}
                      event="email_click"
                      className="tap break-words text-lg text-chrome hover:text-gold-light"
                    >
                      {contact.email}
                    </TrackedLink>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="label">Hours</h3>
              <p className="mt-1 text-silver">{siteConfig.hours}</p>
            </div>
            <div>
              <h3 className="label">Service Area</h3>
              <p className="mt-1 text-silver leading-relaxed">
                {siteConfig.serviceAreas.join(", ")}, and surrounding Las Vegas Valley communities.
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-3 border border-chrome/[0.14] p-8 sm:p-10 bg-carbon">
          <EstimateForm />
        </div>
      </div>
    </section>
  );
}
