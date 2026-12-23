import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Arrow from "@/components/Arrow";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import CTAButton from "@/components/CTAButton";
import CTABand from "@/components/CTABand";
import PageHero from "@/components/PageHero";
import Image from "next/image";
import SectionHeading from "@/components/SectionHeading";
import { getProjectBySlug, projectNumber, projects } from "@/lib/projects-data";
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

  const next = projects[(projects.findIndex((p) => p.slug === project.slug) + 1) % projects.length];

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

      <PageHero
        eyebrow={`${projectNumber(project)} · ${project.projectType}`}
        title={project.address}
        description={project.city}
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/projects", label: "Projects" },
        ]}
      />

      <section className="shell py-10 sm:py-16">
        <figure className="panel panel-gold overflow-hidden p-2 sm:p-3">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[13px] sm:aspect-[16/9] lg:aspect-[21/10]">
            <Image
              src={project.heroImage}
              alt={`${project.address}, ${project.city}`}
              fill
              priority
              sizes="(min-width: 1280px) 1200px, 100vw"
              className="object-cover"
            />
          </div>
        </figure>

        {project.beforeAfter && project.beforeAfter.length > 0 && (
          <div className="mx-auto my-14 max-w-4xl sm:my-20">
            <SectionHeading
              eyebrow="Transformation"
              title="Before & After"
              description="Slide left to reveal the pre-renovation condition, or switch rooms below."
            />
            <div className="panel panel-gold mt-7 p-2 sm:mt-9 sm:p-3">
              <BeforeAfterSlider pairs={project.beforeAfter} projectAddress={project.address} />
            </div>
          </div>
        )}

        {project.galleryImages.length > 0 && (
          <ul aria-label={`${project.address} photo gallery`} className="mt-4 grid gap-4 sm:mt-5 sm:grid-cols-2 sm:gap-5 lg:grid-cols-6">
            {project.galleryImages.map((src, i) => (
              <li
                key={src}
                className={`panel panel-gold overflow-hidden p-1.5 sm:p-2 ${i < 2 ? "lg:col-span-3" : "lg:col-span-2"}`}
              >
                <div className="relative aspect-[3/2] overflow-hidden rounded-[11px]">
                  <Image
                    src={src}
                    alt={`${project.address} finished photo ${i + 1}`}
                    fill
                    sizes="(min-width: 1024px) 50vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-[1.7fr_1fr] lg:gap-20">
          <div>
            <SectionHeading eyebrow="Project Overview" title="A clear plan, carried through." />
            <p className="mt-7 text-xl leading-relaxed text-ivory">{project.summary}</p>
            <p className="mt-5 text-[17px] leading-relaxed text-silver">{project.detail}</p>

            {service && (
              <>
                <h3 className="mt-12 text-2xl">How we approach {service.shortName.toLowerCase()}</h3>
                <ol className="mt-5">
                  {service.approach.map((item, i) => (
                    <li key={item} className="flex gap-5 border-t border-chrome/[0.14] py-5 text-[17px] leading-relaxed text-silver">
                      <span className="pt-1 font-mono text-xs text-gold">{String(i + 1).padStart(2, "0")}</span>
                      {item}
                    </li>
                  ))}
                </ol>
              </>
            )}
          </div>

          <aside className="panel panel-gold self-start p-6 sm:p-8 lg:sticky lg:top-28">
            <dl className="space-y-6 text-lg text-chrome">
              <div>
                <dt className="label">Project Type</dt>
                <dd className="mt-1.5">{project.projectType}</dd>
              </div>
              <div>
                <dt className="label">Location</dt>
                <dd className="mt-1.5">{project.city}</dd>
              </div>
              {service && (
                <div>
                  <dt className="label">Related Service</dt>
                  <dd>
                    <Link href={`/services/${service.slug}`} className="tap gap-2 text-gold-light">
                      {service.name} <Arrow />
                    </Link>
                  </dd>
                </div>
              )}
            </dl>
            <CTAButton href="/#estimate" className="mt-7 w-full">Request Estimate</CTAButton>
          </aside>
        </div>
      </section>

      <div className="rule" />
      <nav aria-label="Next project" className="shell">
        <Link href={`/projects/${next.slug}`} className="group flex min-h-[132px] items-center justify-between gap-6 py-8">
          <span className="min-w-0">
            <span className="label block">Next · {projectNumber(next)}</span>
            <span className="mt-2 block text-3xl font-bold uppercase leading-none tracking-display text-chrome transition-colors group-hover:text-gold-light sm:text-5xl">
              {next.address}
            </span>
          </span>
          <Arrow className="text-gold transition-transform duration-300 group-hover:translate-x-1.5" />
        </Link>
      </nav>
      <div className="rule mb-14 sm:mb-20" />

      <CTABand
        title="Planning something similar?"
        description="Tell us about your property and your goals. We'll talk through scope, budget, and next steps."
      />
    </>
  );
}
