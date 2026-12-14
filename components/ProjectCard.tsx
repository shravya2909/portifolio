"use client";

import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/projects";
import { ProjectIcon } from "@/lib/icons";

// Keep this breakpoint (md) in sync with the grid-cols breakpoint on the
// container in ProjectsSection.tsx — a span class active before the grid
// itself switches to multiple columns creates stray implicit tracks.
const SIZE_CLASSES: Record<NonNullable<Project["size"]>, string> = {
  xl: "md:col-span-2 md:row-span-2 aspect-[4/3] md:aspect-auto",
  lg: "md:col-span-1 md:row-span-2 aspect-[4/3] md:aspect-auto",
  md: "aspect-[4/3]",
  sm: "aspect-[4/3]",
};

export function ProjectCard({
  project,
  uniform = false,
}: {
  project: Project;
  /** Ignore the bento size spans and render as a plain uniform tile (for strips/featured rows). */
  uniform?: boolean;
}) {
  return (
    <Link href={`/work/${project.slug}`} className="group block h-full">
      <motion.article
        whileHover={{ y: -4 }}
        transition={{ duration: 0.3, ease: [0.16, 0.84, 0.2, 1] }}
        className={`relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[var(--line-strong)] bg-[rgba(242,234,219,0.03)] p-6 ${
          !uniform && project.size ? SIZE_CLASSES[project.size] : "aspect-[4/3]"
        }`}
      >
        {project.image ? (
          <div className="absolute inset-0 -z-10">
            <Image
              src={project.image}
              alt={project.imageAlt ?? ""}
              fill
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="object-cover opacity-30 transition-opacity duration-500 group-hover:opacity-45"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/70 to-charcoal/30" />
          </div>
        ) : null}

        <span className="inline-flex h-9 w-9 items-center justify-center text-maroon-bright">
          <ProjectIcon icon={project.slug} className="h-7 w-7" />
        </span>

        <div>
          <span
            className={`mb-2 inline-block text-xs uppercase tracking-wide ${
              project.featured ? "text-maroon-bright" : "text-cream-dim opacity-80"
            }`}
          >
            {project.tag}
          </span>
          <h3 className="font-serif text-xl font-medium leading-tight transition-colors group-hover:text-maroon-bright sm:text-2xl">
            {project.title}
          </h3>
          <p className="mt-2 line-clamp-2 text-sm text-cream-dim">{project.summary}</p>
        </div>
      </motion.article>
    </Link>
  );
}

export function ProjectLineItem({ project }: { project: Project }) {
  return (
    <Link
      href={`/work/${project.slug}`}
      className="group flex items-center justify-between gap-4 border-b border-[var(--line)] py-4 transition-colors hover:text-maroon-bright"
    >
      <h4 className="font-serif text-base font-medium sm:text-lg">{project.title}</h4>
      <span className="shrink-0 text-xs text-cream-dim">{project.tag}</span>
    </Link>
  );
}
