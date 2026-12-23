import Image from "next/image";
import CTAButton from "@/components/CTAButton";
import EstimateForm from "@/components/EstimateForm";
import ProjectDossier from "@/components/ProjectDossier";
import ProjectGallery from "@/components/ProjectGallery";
import SectionHeading from "@/components/SectionHeading";
import TrackedLink from "@/components/TrackedLink";
import { projects } from "@/lib/projects-data";
import { siteConfig, teamContacts } from "@/lib/site-config";

const WARRANTY_STATS = [
  { value: "6", unit: "Months", label: "Term" },
  { value: "$10,000", unit: "Cap", label: "Total coverage cap" },
  { value: "$50/hr", unit: "Labor", label: "Applied toward cap" },
];

const rise = (i: number) => ({ "--i": i }) as React.CSSProperties;

export default function HomePage() {
  return (
    <>
      {/* 01 · HERO */}
      <section className="shell grid items-center gap-12 pb-16 pt-9 sm:pt-16 lg:min-h-[calc(100svh-77px)] lg:grid-cols-[1.12fr_1fr] lg:gap-14 lg:py-16">
        <div>
          <p className="eyebrow rise !tracking-[0.13em] sm:!tracking-mono">G3P Construction · Las Vegas, NV</p>
          <h1 className="mt-5 text-[clamp(3.1rem,16.4vw,6.5rem)] leading-[0.94] tracking-[-0.045em] lg:text-[clamp(5rem,7.3vw,7rem)]">
            <span className="rise text-gold-metal block" style={rise(1)}>Quality.</span>
            <span className="rise block" style={rise(2)}>Integrity.</span>
            <span className="rise block" style={rise(3)}>Results.</span>
          </h1>
          <p className="rise mt-6 max-w-md text-lg leading-relaxed text-silver sm:text-xl sm:leading-relaxed" style={rise(4)}>
            Remodeling and renovation for Las Vegas homeowners and investors.
          </p>
          <div className="rise mt-8 flex flex-col gap-3 sm:flex-row" style={rise(5)}>
            <CTAButton href="/#estimate" className="min-h-[62px] text-lg sm:px-10">Request Estimate</CTAButton>
            <CTAButton href="/projects" variant="secondary" className="min-h-[62px] text-lg sm:px-9">Explore Projects</CTAButton>
          </div>
        </div>
        <div className="rise min-w-0" style={rise(6)}>
          <ProjectDossier projects={projects} />
        </div>
      </section>

      {/* 02 · SELECTED PROJECTS */}
      <div className="rule" />
      <section className="shell py-20 sm:py-28 lg:py-36">
        <SectionHeading eyebrow="02 · Selected Projects" title="Real Las Vegas addresses." />
        <div className="mt-10 sm:mt-14">
          <ProjectGallery projects={projects.slice(0, 4)} />
        </div>
        <CTAButton href="/projects" variant="secondary" className="mt-6 w-full sm:mt-10 sm:w-auto">
          View all {projects.length} projects
        </CTAButton>
      </section>

      {/* 03 · LEGACY WARRANTY */}
      <div className="rule" />
      <section className="shell py-20 sm:py-28 lg:py-36">
        <div className="panel panel-gold overflow-hidden p-5 py-10 sm:p-12 lg:p-16">
          <div className="grid items-center gap-10 lg:grid-cols-[auto_1fr] lg:gap-20">
            <div className="relative mx-auto w-60 sm:w-80 lg:w-[23rem]">
              <div aria-hidden="true" className="halo absolute -inset-[35%]" />
              <Image
                src="/images/legacy-warranty-logo.png"
                alt="Legacy Warranty by GGRE Team Investments"
                width={1254}
                height={1254}
                sizes="(min-width: 1024px) 368px, (min-width: 640px) 320px, 240px"
                className="relative w-full rounded-full"
              />
            </div>
            <div className="relative min-w-0">
              <SectionHeading eyebrow="03 · Legacy Warranty" title="Covered after closing." />
              <p className="mt-4 text-lg text-gold-light">Powered by GGRE Team Investments</p>
              <p className="mt-4 max-w-xl text-[17px] leading-relaxed text-silver">
                A 6-month limited seller workmanship warranty for buyers of homes renovated by GGRE Team
                Investments. Each covered repair counts labor and materials toward a combined $10,000 coverage cap.
              </p>
            </div>
          </div>

          <dl className="relative mt-10 grid grid-cols-2 gap-3 lg:mt-14 lg:grid-cols-3">
            {WARRANTY_STATS.map((stat) => (
              <div
                key={stat.unit}
                className="flex flex-col-reverse justify-end rounded-2xl border border-chrome/[0.14] bg-obsidian/60 p-4 first:col-span-2 sm:p-6 lg:first:col-span-1"
              >
                <dt className="label !tracking-[0.06em] mt-2">{stat.label}</dt>
                <dd className="font-mono font-bold uppercase text-gold-light">
                  <span className="block text-[1.7rem] leading-none tracking-[-0.06em] text-chrome sm:text-4xl">{stat.value}</span>
                  <span className="mt-2.5 block text-xs tracking-mono">{stat.unit}</span>
                </dd>
              </div>
            ))}
          </dl>

          <div className="relative mt-6 flex flex-col gap-3 sm:flex-row lg:mt-8">
            <CTAButton href="/legacy-warranty">Explore Legacy Warranty</CTAButton>
            <CTAButton href="/legacy-warranty/portal" variant="secondary">Property Portal Login</CTAButton>
          </div>
        </div>
      </section>

      {/* 04 · START A PROJECT */}
      <div className="rule" />
      <section id="estimate" className="shell scroll-mt-16 py-20 sm:py-28 lg:py-36">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="04 · Start a Project"
              title="Tell us about your property."
              description="Send a few details and we'll talk through scope, budget, and next steps."
            />
            <TrackedLink
              href={siteConfig.phoneHref}
              event="phone_click"
              className="mt-8 flex min-h-[60px] items-center whitespace-nowrap font-mono text-[1.75rem] font-bold tracking-[-0.05em] text-gold-light transition-colors hover:text-chrome sm:text-4xl"
            >
              {siteConfig.phone}
            </TrackedLink>
            <dl className="mt-3">
              {teamContacts.map((contact) => (
                <div key={contact.email} className="grid grid-cols-[72px_1fr] items-center gap-3 border-t border-chrome/[0.14]">
                  <dt className="label">{contact.name}</dt>
                  <dd className="min-w-0">
                    <TrackedLink href={`mailto:${contact.email}`} event="email_click" className="tap min-h-[52px] break-all text-chrome">
                      {contact.email}
                    </TrackedLink>
                  </dd>
                </div>
              ))}
              <div className="grid min-h-[52px] grid-cols-[72px_1fr] items-center gap-3 border-t border-chrome/[0.14]">
                <dt className="label">Hours</dt>
                <dd>{siteConfig.hoursShort}</dd>
              </div>
              <div className="grid min-h-[52px] grid-cols-[72px_1fr] items-center gap-3 border-y border-chrome/[0.14]">
                <dt className="label">Area</dt>
                <dd>Las Vegas Valley</dd>
              </div>
            </dl>
          </div>
          <div className="panel panel-gold p-5 pt-7 sm:p-10">
            <EstimateForm />
          </div>
        </div>
      </section>
    </>
  );
}
