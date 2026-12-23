import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CTAButton from "@/components/CTAButton";
import { ProjectArt } from "@/components/ProjectCard";
import SectionHeading from "@/components/SectionHeading";
import { getProjectBySlug, projects } from "@/lib/projects-data";
import { getServiceBySlug } from "@/lib/services-data";
import { siteConfig } from "@/lib/site-config";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const project = getProjectBySlug(params.slug);
  if (!project) return {};
  return {
    title: `${project.address}: ${project.projectType}`,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
  };
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const project = getProjectBySlug(params.slug);
  if (!project) notFound();

  const service = getServiceBySlug(project.serviceSlug);

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
      { "@type": "ListItem", position: 2, name: "Projects", item: `${siteConfig.url}/projects` },
      { "@type": "ListItem", position: 3, name: project.address, item: `${siteConfig.url}/projects/${project.slug}` },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <section className="bg-ink-950 text-paper-50 py-20">
        <div className="max-w-container mx-auto px-6 lg:px-10">
          <nav className="text-xs text-ink-400 mb-6">
            <Link href="/" className="hover:text-gold-400">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/projects" className="hover:text-gold-400">Projects</Link>
          </nav>
          <p className="text-xs font-medium tracking-[0.28em] uppercase text-gold-400 mb-5">
            {project.projectType}
          </p>
          <h1 className="font-display text-4xl sm:text-5xl max-w-2xl">{project.address}</h1>
          <p className="mt-3 text-ink-300">{project.city}</p>
        </div>
      </section>

      <section className="max-w-container mx-auto px-6 lg:px-10 py-20">
        <div className="aspect-[16/7] bg-ink-900 overflow-hidden border border-ink-100">
          <ProjectArt />
        </div>

        <div className="mt-14 grid lg:grid-cols-3 gap-14">
          <div className="lg:col-span-2">
            <SectionHeading eyebrow="Project Overview" title="A clear plan, carried through." />
            <p className="mt-6 text-ink-600 leading-relaxed">{project.summary}</p>
            <p className="mt-4 text-ink-600 leading-relaxed">{project.detail}</p>

            {service && (
              <>
                <h3 className="mt-10 font-display text-xl text-ink-950">
                  How we approach {service.shortName.toLowerCase()}
                </h3>
                <ul className="mt-5 space-y-4">
                  {service.approach.map((item) => (
                    <li key={item} className="flex gap-3 text-sm leading-relaxed text-ink-700">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-gold-600" />
                      {item}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
          <div>
            <div className="border border-ink-100 p-7">
              <h3 className="text-xs font-medium tracking-[0.2em] uppercase text-ink-400">
                Project Type
              </h3>
              <p className="mt-2 text-ink-950">{project.projectType}</p>

              <h3 className="mt-6 text-xs font-medium tracking-[0.2em] uppercase text-ink-400">
                Location
              </h3>
              <p className="mt-2 text-ink-950">{project.city}</p>

              {service && (
                <>
                  <h3 className="mt-6 text-xs font-medium tracking-[0.2em] uppercase text-ink-400">
                    Related Service
                  </h3>
                  <Link
                    href={`/services/${service.slug}`}
                    className="mt-2 inline-block text-gold-700 hover:text-gold-600"
                  >
                    {service.name} →
                  </Link>
                </>
              )}

              <div className="mt-8">
                <CTAButton href="/contact" className="w-full">
                  Request an Estimate
                </CTAButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-paper-100 py-20">
        <div className="max-w-container mx-auto px-6 lg:px-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <SectionHeading
            title="Planning something similar?"
            description="Tell us about your property and your goals. We'll talk through scope, budget, and next steps."
          />
          <CTAButton href="/contact">Request a Project Estimate</CTAButton>
        </div>
      </section>
    </>
  );
}
