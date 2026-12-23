import type { Metadata } from "next";
import CTABand from "@/components/CTABand";
import PageHero from "@/components/PageHero";
import ProjectGallery from "@/components/ProjectGallery";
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
      <PageHero
        eyebrow={`Projects · 01–${String(projects.length).padStart(2, "0")}`}
        title="Real addresses. Real Las Vegas projects."
        description="From homes being remodeled for the people who live there to investment properties headed for market, each project gets a clear plan and a team that stands behind the work."
      />
      <section className="shell py-12 sm:py-20">
        <ProjectGallery projects={projects} />
        <p className="label mt-6">Images are illustrations, not photographs of the homes.</p>
      </section>
      <CTABand
        title="Your property could be next."
        description="Tell us where it is and what you'd like to accomplish. We'll talk through scope and next steps."
      />
    </>
  );
}
