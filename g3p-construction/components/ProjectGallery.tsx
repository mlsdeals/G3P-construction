import { Project } from "@/lib/projects-data";
import ProjectCard from "./ProjectCard";

/** Single column on phones; alternating wide and narrow frames on desktop. */
export default function ProjectGallery({ projects }: { projects: Project[] }) {
  return (
    <ul className="grid gap-4 sm:gap-5 md:grid-cols-12">
      {projects.map((project, i) => {
        const wide = i % 4 === 0 || i % 4 === 3;
        return (
          <li key={project.slug} className={`reveal ${wide ? "md:col-span-7" : "md:col-span-5"}`}>
            <ProjectCard project={project} className="min-h-[340px] sm:min-h-[420px] lg:min-h-[480px]" />
          </li>
        );
      })}
    </ul>
  );
}
