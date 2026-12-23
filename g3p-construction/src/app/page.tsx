import Link from "next/link";
import CTAButton from "@/components/CTAButton";
import SectionHeading from "@/components/SectionHeading";
import ServiceCard from "@/components/ServiceCard";
import ProjectCard from "@/components/ProjectCard";
import TrustBar from "@/components/TrustBar";
import { services } from "@/lib/services-data";
import { projects } from "@/lib/projects-data";
import { siteConfig } from "@/lib/site-config";

export default function HomePage() {
  const featured = projects.slice(0, 3);

  return (
    <>
      {/* HERO */}
      <section className="relative bg-ink-950 text-paper-50 overflow-hidden">
        <HeroArt />
        <div className="relative max-w-container mx-auto px-6 lg:px-10 pt-16 pb-16 sm:pt-24 sm:pb-20 lg:pt-36 lg:pb-32">
          <p className="text-xs font-medium tracking-[0.28em] uppercase text-gold-400 mb-6">
            Las Vegas Construction &amp; Renovation
          </p>
          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl leading-[1.04] max-w-3xl">
            Quality.<br />
            Integrity.<br />
            <span className="italic text-gold-300">Results.</span>
          </h1>
          <p className="mt-8 max-w-xl text-base sm:text-lg leading-relaxed text-ink-200">
            Remodeling, renovation, and general contracting for Las Vegas homeowners and
            real estate investors. Clear scope, steady communication, and work done right.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <CTAButton href="/contact" variant="primary" className="!bg-gold-600 hover:!bg-gold-500 !text-ink-950">
              Request a Project Estimate
            </CTAButton>
            <CTAButton href="/projects" variant="ghost">
              View Our Work
            </CTAButton>
          </div>
        </div>
      </section>

      <TrustBar />

      {/* CORE SERVICES */}
      <section className="max-w-container mx-auto px-6 lg:px-10 py-16 sm:py-20 lg:py-24">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14">
          <SectionHeading
            eyebrow="What We Do"
            title="One team, accountable for the whole job."
            description="Whether you're remodeling the home you love or preparing a property to sell or lease, G3P manages the work from first site walk to final walkthrough."
          />
          <Link
            href="/services"
            className="text-xs font-medium tracking-[0.14em] uppercase text-ink-950 hover:text-gold-700 whitespace-nowrap"
          >
            View All Services →
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service, i) => (
            <ServiceCard key={service.slug} service={service} index={i} />
          ))}
        </div>
      </section>

      {/* WHY G3P */}
      <section className="bg-ink-950 text-paper-50 py-16 sm:py-20 lg:py-24">
        <div className="max-w-container mx-auto px-6 lg:px-10">
          <SectionHeading
            eyebrow="Why G3P"
            title="Three principles. No exceptions."
            dark
          />
          <div className="mt-14 grid md:grid-cols-3 gap-px bg-ink-800">
            {[
              {
                title: "Quality",
                body: "Materials, methods, and finish work chosen to last. We check the work at every phase, while problems are still easy to fix.",
              },
              {
                title: "Integrity",
                body: "A written scope, a schedule you can hold us to, and no change orders built without your approval.",
              },
              {
                title: "Results",
                body: "A finished project measured against the goal you started with: a home that works better or a property ready for market.",
              },
            ].map((item) => (
              <div key={item.title} className="bg-ink-900 p-10">
                <h3 className="font-display italic text-2xl text-gold-300">{item.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-ink-200">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      <section className="bg-paper-100 py-16 sm:py-20 lg:py-24">
        <div className="max-w-container mx-auto px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14">
            <SectionHeading
              eyebrow="Our Work"
              title="Projects across Las Vegas."
              description="Home remodels, investment property renovations, and general contracting, all held to the same standard."
            />
            <Link
              href="/projects"
              className="text-xs font-medium tracking-[0.14em] uppercase text-ink-950 hover:text-gold-700 whitespace-nowrap"
            >
              View All Projects →
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {featured.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* WHO WE WORK WITH */}
      <section className="max-w-container mx-auto px-6 lg:px-10 py-16 sm:py-20 lg:py-24">
        <SectionHeading eyebrow="Who We Work With" title="Your goals set the plan." />
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { title: "Homeowners", body: "Remodels planned around your household, your budget, and how you want to live." },
            { title: "Investors", body: "Flips and rental renovations scoped to your numbers and your exit." },
            { title: "Realtors", body: "A responsive construction partner for your listings and your clients." },
            { title: "Property Owners", body: "Repairs and upgrades that get a property ready to sell or lease." },
          ].map((item) => (
            <div key={item.title} className="border border-ink-100 p-7">
              <h3 className="font-display text-lg text-ink-950">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-600">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICE AREA */}
      <section className="bg-paper-100 py-16 sm:py-20 lg:py-24">
        <div className="max-w-container mx-auto px-6 lg:px-10 grid lg:grid-cols-2 gap-14 items-center">
          <div>
            <SectionHeading
              eyebrow="Service Area"
              title="Working across the Las Vegas Valley."
              description="We're based in Las Vegas and work on homes and investment properties throughout the valley. Not sure if you're in our area? Just ask."
            />
          </div>
          <div className="flex flex-wrap gap-3">
            {siteConfig.serviceAreas.map((area) => (
              <span
                key={area}
                className="border border-ink-200 px-4 py-2 text-xs font-medium tracking-[0.08em] uppercase text-ink-700"
              >
                {area}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-ink-950 text-paper-50 py-20 sm:py-24 lg:py-28 relative overflow-hidden">
        <HeroArt subtle />
        <div className="relative max-w-container mx-auto px-6 lg:px-10 text-center">
          <h2 className="font-display text-4xl sm:text-5xl leading-tight max-w-2xl mx-auto">
            Let&rsquo;s build something <span className="italic text-gold-300">better.</span>
          </h2>
          <p className="mt-5 text-ink-200 max-w-md mx-auto">
            Tell us what you have in mind and we&rsquo;ll talk through scope, budget, and next steps.
          </p>
          <div className="mt-10">
            <CTAButton href="/contact" className="!bg-gold-600 hover:!bg-gold-500 !text-ink-950">
              Request a Project Estimate
            </CTAButton>
          </div>
        </div>
      </section>
    </>
  );
}

function HeroArt({ subtle = false }: { subtle?: boolean }) {
  return (
    <svg
      className={`absolute inset-0 h-full w-full ${subtle ? "opacity-[0.06]" : "opacity-[0.12]"}`}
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
