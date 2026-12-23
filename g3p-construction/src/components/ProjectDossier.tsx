"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Project, projectNumber } from "@/lib/projects-data";
import Arrow from "./Arrow";
import BeforeAfterSlider from "./BeforeAfterSlider";
import Image from "next/image";

const INTERVAL_MS = 4500;

/** Hero showcase: steps through the project list until the visitor takes over. */
export default function ProjectDossier({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState(0);
  // Starts paused so nothing moves for visitors who prefer reduced motion.
  const [playing, setPlaying] = useState(false);
  const project = projects[active];

  useEffect(() => {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPlaying(true);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => setActive((i) => (i + 1) % projects.length), INTERVAL_MS);
    return () => clearInterval(timer);
  }, [playing, projects.length]);

  return (
    <section aria-label="Project dossier" className="panel panel-gold p-3 sm:p-4">
      <div className="flex min-h-[44px] items-center justify-between gap-3 px-2">
        <p className="flex items-center gap-3 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-chrome">
          <span className="pulse-dot" />
          Las Vegas · Dossier
        </p>
        <div className="flex items-center gap-1">
          <span className="font-mono text-xs text-gold">
            {projectNumber(project)} / {String(projects.length).padStart(2, "0")}
          </span>
          <button
            type="button"
            onClick={() => setPlaying((v) => !v)}
            aria-label={playing ? "Pause project rotation" : "Play project rotation"}
            className="-mr-2 flex h-11 w-11 items-center justify-center text-muted transition-colors hover:text-gold-light"
          >
            <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d={playing ? "M6 4h4v16H6zM14 4h4v16h-4z" : "M6 3l15 9-15 9z"} />
            </svg>
          </button>
        </div>
      </div>

      {project.beforeAfter && project.beforeAfter.length > 0 ? (
        // The slider sits outside the link so dragging and tapping never navigate.
        <div key={project.slug} className="fade mt-1 overflow-hidden rounded-xl border border-chrome/[0.14]">
          <BeforeAfterSlider
            key={project.slug}
            pairs={project.beforeAfter}
            projectAddress={project.address}
            compact
            priority={active === 0}
            onInteract={() => setPlaying(false)}
          />
          <Link href={`/projects/${project.slug}`} className="group block focus-visible:-outline-offset-2">
            <ProjectMeta project={project} />
          </Link>
        </div>
      ) : (
        <Link href={`/projects/${project.slug}`} className="group mt-1 block overflow-hidden rounded-xl border border-chrome/[0.14]">
          <div key={project.slug} className="fade">
            <div className="relative">
              {/* Same height as the slider plus its controls, so rotation never shifts the page. */}
              <div className="aspect-[16/11] sm:aspect-[16/10]" />
              <div className="h-[120px]" />
              <Image
                src={project.heroImage}
                alt={`${project.address}, ${project.city}`}
                fill
                priority={active === 0}
                sizes="(min-width: 1024px) 640px, 100vw"
                className="object-cover"
              />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-obsidian/70 via-transparent to-transparent" />
            </div>
            <ProjectMeta project={project} />
          </div>
        </Link>
      )}

      <div className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-8">
        {projects.map((item, i) => (
          <button
            key={item.slug}
            type="button"
            aria-label={`Show ${item.address}`}
            aria-pressed={i === active}
            onClick={() => {
              setActive(i);
              setPlaying(false);
            }}
            className={`min-h-[44px] rounded-lg border font-mono text-xs transition-colors duration-300 ${
              i === active
                ? "border-gold bg-gold/15 font-bold text-gold-light"
                : "border-chrome/[0.14] text-muted hover:border-chrome/30 hover:text-chrome"
            }`}
          >
            {projectNumber(item)}
          </button>
        ))}
      </div>
    </section>
  );
}

function ProjectMeta({ project }: { project: Project }) {
  return (
    <div className="flex items-center justify-between gap-4 border-t border-chrome/[0.14] bg-obsidian/60 p-4 sm:p-5">
      <div className="min-w-0">
        <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-gold">{project.projectType}</p>
        <p className="mt-1.5 text-xl font-bold uppercase leading-tight tracking-display text-chrome sm:text-2xl">
          {project.address}
        </p>
        <p className="mt-1 text-sm text-muted">{project.city}</p>
      </div>
      <Arrow className="text-gold transition-transform duration-300 group-hover:translate-x-1" />
    </div>
  );
}
