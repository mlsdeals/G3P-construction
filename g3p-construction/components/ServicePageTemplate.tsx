import Link from "next/link";
import SectionHeading from "./SectionHeading";
import CTAButton from "./CTAButton";
import ProjectCard from "./ProjectCard";
import { getServiceBySlug, services } from "@/lib/services-data";
import { projects } from "@/lib/projects-data";
import { siteConfig } from "@/lib/site-config";

export default function ServicePageTemplate({ slug }: { slug: string }) {
  const service = getServiceBySlug(slug);
  if (!service) return null;

  const related = services.filter((s) => s.slug !== slug).slice(0, 2);
  const relatedProjects = projects.filter((p) => p.serviceSlug === slug).slice(0, 3);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: service.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
      { "@type": "ListItem", position: 2, name: "Services", item: `${siteConfig.url}/services` },
      { "@type": "ListItem", position: 3, name: service.name, item: `${siteConfig.url}/services/${service.slug}` },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* HERO */}
      <section className="border-b border-chrome/[0.14] py-20">
        <div className="shell">
          <nav className="label mb-4 flex flex-wrap items-center">
            <Link href="/" className="tap">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/services" className="tap">Services</Link>
            <span className="mx-2">/</span>
            <span className="text-silver">{service.name}</span>
          </nav>
          <p className="eyebrow mb-5">
            Las Vegas Valley
          </p>
          <h1 className="font-display text-4xl sm:text-5xl max-w-2xl">{service.name} in Las Vegas</h1>
          <p className="mt-6 max-w-xl text-silver leading-relaxed">{service.intro}</p>
          <div className="mt-9">
            <CTAButton href="/contact">
              Request a Project Estimate
            </CTAButton>
          </div>
        </div>
      </section>

      {/* SCOPE */}
      <section className="shell py-20 grid lg:grid-cols-2 gap-14">
        <div>
          <SectionHeading eyebrow="Scope" title="What's included" />
          <ul className="mt-8 space-y-4">
            {service.scope.map((item) => (
              <li key={item} className="flex gap-3 text-sm leading-relaxed text-silver">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-gold" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <SectionHeading eyebrow="The G3P Approach" title="How we run the work" />
          <ul className="mt-8 space-y-4">
            {service.approach.map((item) => (
              <li key={item} className="flex gap-3 text-sm leading-relaxed text-silver">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-gold" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* RELEVANT PROJECTS */}
      {relatedProjects.length > 0 && (
        <section className="border-y border-chrome/[0.14] bg-carbon/70 py-20">
          <div className="shell">
            <SectionHeading eyebrow="Our Work" title={`${service.shortName} projects`} />
            <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {relatedProjects.map((p) => (
                <ProjectCard key={p.slug} project={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* SERVICE AREA */}
      <section className="shell py-20">
        <SectionHeading
          eyebrow="Service Area"
          title={`${service.shortName} across the Las Vegas Valley`}
          description={`We work in ${siteConfig.serviceAreas.slice(0, 6).join(", ")}, and surrounding communities.`}
        />
      </section>

      {/* FAQ */}
      <section className="border-y border-chrome/[0.14] bg-carbon/70 py-20">
        <div className="shell max-w-3xl">
          <SectionHeading eyebrow="FAQ" title="Common questions" />
          <div className="mt-10 divide-y divide-chrome/[0.14]">
            {service.faqs.map((faq) => (
              <div key={faq.q} className="py-6">
                <h3 className="font-display text-lg text-chrome">{faq.q}</h3>
                <p className="mt-2 text-sm leading-relaxed text-silver">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RELATED SERVICES */}
      <section className="shell py-20">
        <SectionHeading eyebrow="Related Services" title="More ways we can help" />
        <div className="mt-10 grid sm:grid-cols-2 gap-5">
          {related.map((s) => (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              className="border border-chrome/[0.14] p-7 hover:border-gold transition-colors group"
            >
              <h3 className="font-display text-lg text-chrome group-hover:text-gold-light">{s.name}</h3>
              <p className="mt-2 text-sm text-silver">{s.summary}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="border-b border-chrome/[0.14] py-20 text-center">
        <div className="shell">
          <h2 className="font-display text-3xl sm:text-4xl max-w-xl mx-auto">
            Ready to talk through your project?
          </h2>
          <p className="mt-5 text-silver max-w-md mx-auto">
            Send us the details or call{" "}
            <a href={siteConfig.phoneHref} className="link">{siteConfig.phone}</a>.
            We&rsquo;re available {siteConfig.hours}.
          </p>
          <div className="mt-8">
            <CTAButton href="/contact">
              Request a Project Estimate
            </CTAButton>
          </div>
        </div>
      </section>
    </>
  );
}
