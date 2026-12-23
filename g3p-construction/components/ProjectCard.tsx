import Link from "next/link";
import { Project, projectNumber } from "@/lib/projects-data";
import Arrow from "./Arrow";
import Image from "next/image";

export default function ProjectCard({ project, className = "" }: { project: Project; className?: string }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className={`panel group block overflow-hidden transition-[transform,border-color,box-shadow] duration-500 ease-out active:scale-[0.985] active:border-gold/60 md:hover:-translate-y-1.5 md:hover:border-gold/60 md:hover:shadow-[0_30px_70px_-30px_rgba(200,165,106,0.45)] ${className}`}
    >
      <div className="absolute inset-0 transition-transform duration-[1200ms] ease-out md:group-hover:scale-[1.04]">
        <Image
          src={project.heroImage}
          alt={`${project.address}, ${project.city}`}
          fill
          sizes="(min-width: 1024px) 50vw, (min-width: 768px) 60vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/10 to-transparent" />

      <div className="relative flex h-full min-h-[inherit] flex-col justify-between p-5 sm:p-7">
        <div className="flex items-start justify-between gap-4 font-mono text-xs">
          <span className="font-bold tracking-mono text-gold-light">{projectNumber(project)}</span>
          <span className="rounded-full border border-chrome/20 bg-obsidian/70 px-3 py-1.5 text-[10px] uppercase tracking-[0.1em] text-silver">
            {project.projectType}
          </span>
        </div>
        <div className="flex items-end justify-between gap-4">
          <div className="min-w-0">
            <h3 className="text-[1.6rem] font-bold uppercase leading-none tracking-display sm:text-3xl">{project.address}</h3>
            <p className="label mt-3">{project.city}</p>
          </div>
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold/50 bg-obsidian/60 text-gold-light transition-colors duration-300 group-hover:bg-gold group-hover:text-obsidian">
            <Arrow />
          </span>
        </div>
      </div>
    </Link>
  );
}
