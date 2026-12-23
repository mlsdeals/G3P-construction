import Image from "next/image";
import Link from "next/link";
import CTAButton from "@/components/CTAButton";
import EstimateForm from "@/components/EstimateForm";
import ProjectCard from "@/components/ProjectCard";
import SectionHeading from "@/components/SectionHeading";
import TrackedLink from "@/components/TrackedLink";
import { projects } from "@/lib/projects-data";
import { siteConfig, teamContacts } from "@/lib/site-config";

const contactLabel = "text-xs font-medium tracking-[0.2em] uppercase text-ink-600";

export default function HomePage() {
  const featured = projects.slice(0, 3);

  return (
    <>
      {/* HERO */}
      <section className="relative bg-ink-950 text-paper-50 overflow-hidden">
        <HeroArt />
        <div className="relative max-w-container mx-auto px-6 lg:px-10 py-20 sm:py-24 lg:py-32">
          <p className="text-xs font-medium tracking-[0.28em] uppercase text-gold-400 mb-6">
            Las Vegas Construction &amp; Renovation
          </p>
          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl leading-[1.04]">
            Quality.<br />
            Integrity.<br />
            <span className="italic text-gold-300">Results.</span>
          </h1>
          <p className="mt-7 max-w-md text-base sm:text-lg leading-relaxed text-ink-200">
            Remodeling and renovation for Las Vegas homeowners and investors.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <CTAButton href="#estimate" className="!bg-gold-600 hover:!bg-gold-500 !text-ink-950">
              Request a Project Estimate
            </CTAButton>
            <CTAButton href="/projects" variant="ghost">
              View Projects
            </CTAButton>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="max-w-container mx-auto px-6 lg:px-10 py-16 sm:py-20">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
          <SectionHeading title="Projects" />
          <Link
            href="/projects"
            className="text-xs font-medium tracking-[0.14em] uppercase text-ink-950 hover:text-gold-700"
          >
            View All Projects →
          </Link>
        </div>
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {featured.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      {/* LEGACY WARRANTY */}
      <section className="bg-ink-950 text-paper-50">
        <div className="max-w-container mx-auto px-6 lg:px-10 py-16 sm:py-20 grid md:grid-cols-[auto_1fr] items-center gap-10 lg:gap-16">
          <Image
            src="/images/legacy-warranty-logo.png"
            alt="Legacy Warranty by GGRE Team Investments"
            width={1254}
            height={1254}
            sizes="(min-width: 640px) 288px, 224px"
            className="h-56 w-56 sm:h-72 sm:w-72 mx-auto"
          />
          <div>
            <h2 className="font-display text-3xl sm:text-4xl leading-[1.15]">Legacy Warranty</h2>
            <p className="mt-3 text-gold-300">Powered by GGRE Team Investments</p>
            <p className="mt-5 max-w-xl leading-relaxed text-ink-200">
              A 6-month limited seller workmanship warranty for buyers of homes renovated by GGRE Team
              Investments, with a $10,000 warranty credit.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-5">
              <CTAButton href="/legacy-warranty" className="!bg-gold-600 hover:!bg-gold-500 !text-ink-950">
                Learn About Legacy Warranty
              </CTAButton>
              <Link href="/legacy-warranty#portal-login" className="text-sm text-paper-50 underline underline-offset-4 hover:text-gold-300">
                Property Portal Login
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT & ESTIMATE — scroll margin clears the 80px sticky header */}
      <section id="estimate" className="scroll-mt-20 max-w-container mx-auto px-6 lg:px-10 py-16 sm:py-20">
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
          <div className="lg:col-span-2">
            <SectionHeading title="Request a Project Estimate" />
            <dl className="mt-9 space-y-6">
              <div>
                <dt className={contactLabel}>Phone</dt>
                <dd className="mt-1.5">
                  <TrackedLink href={siteConfig.phoneHref} event="phone_click" className="text-lg text-ink-950 hover:text-gold-700">
                    {siteConfig.phone}
                  </TrackedLink>
                </dd>
              </div>
              <div>
                <dt className={contactLabel}>Email</dt>
                {teamContacts.map((contact) => (
                  <dd key={contact.email} className="mt-1.5">
                    <TrackedLink href={`mailto:${contact.email}`} event="email_click" className="break-words text-ink-950 hover:text-gold-700">
                      {contact.email}
                    </TrackedLink>
                  </dd>
                ))}
              </div>
              <div>
                <dt className={contactLabel}>Hours</dt>
                <dd className="mt-1.5 text-ink-700">{siteConfig.hours}</dd>
              </div>
              <div>
                <dt className={contactLabel}>Service Area</dt>
                <dd className="mt-1.5 text-ink-700">Las Vegas Valley</dd>
              </div>
            </dl>
          </div>
          <div className="lg:col-span-3 border border-ink-100 p-6 sm:p-10">
            <EstimateForm />
          </div>
        </div>
      </section>
    </>
  );
}

function HeroArt() {
  return (
    <svg
      aria-hidden="true"
      className="absolute inset-0 h-full w-full opacity-[0.12]"
      viewBox="0 0 1440 800"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
    >
      <g stroke="#b8863c" strokeWidth="1">
        <path d="M-100 650 L400 300 L750 300 L1540 650" />
        <path d="M100 800 L100 480 L560 230 L1020 480 L1020 800" />
        <path d="M300 800 L300 560 L720 340 L1140 560 L1140 800" />
        <line x1="-100" y1="720" x2="1540" y2="720" />
      </g>
    </svg>
  );
}
