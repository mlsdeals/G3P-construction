import type { Metadata } from "next";
import CTAButton from "@/components/CTAButton";
import SectionHeading from "@/components/SectionHeading";
import ProjectCard from "@/components/ProjectCard";
import { projects } from "@/lib/projects-data";

export const metadata: Metadata = {
  title: "Las Vegas Remodeling & Renovation Projects",
  description:
    "Explore G3P Construction projects across Las Vegas, including home remodeling, investment property renovation, and general contracting.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <section className="bg-ink-950 text-paper-50 py-20">
        <div className="max-w-container mx-auto px-6 lg:px-10">
          <p className="text-xs font-medium tracking-[0.28em] uppercase text-gold-400 mb-5">Our Work</p>
          <h1 className="font-display text-4xl sm:text-5xl max-w-2xl">
            Real addresses. Real Las Vegas projects.
          </h1>
          <p className="mt-6 max-w-xl text-ink-200 leading-relaxed">
            From homes being remodeled for the people who live there to investment
            properties headed for market, each project gets a clear plan and a team that
            stands behind the work.
          </p>
        </div>
      </section>

      <section className="max-w-container mx-auto px-6 lg:px-10 py-16 sm:py-20 lg:py-24">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      <section className="bg-paper-100 py-20">
        <div className="max-w-container mx-auto px-6 lg:px-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <SectionHeading
            title="Your property could be next."
            description="Tell us where it is and what you'd like to accomplish. We'll talk through scope and next steps."
          />
          <CTAButton href="/contact">Request a Project Estimate</CTAButton>
        </div>
      </section>
    </>
  );
}
