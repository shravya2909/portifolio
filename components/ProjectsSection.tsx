import { mainProjects, smallProjects } from "@/lib/projects";
import { ProjectCard, ProjectLineItem } from "./ProjectCard";
import { Reveal } from "./Reveal";

export function ProjectsSection() {
  return (
    <section
      id="work"
      className="bg-gradient-to-b from-maroon to-maroon-deep px-[var(--gutter)] py-[clamp(3.5rem,8vw,7rem)]"
    >
      <div className="mx-auto max-w-[1280px]">
        <Reveal className="mb-[clamp(2rem,5vw,3.5rem)] max-w-[40rem]">
          <p className="mb-2 text-sm font-semibold tracking-wide text-cream-dim opacity-80">Projects</p>
          <h2 className="font-serif text-[clamp(2rem,4.5vw,3rem)] font-semibold">Selected work</h2>
          <p className="mt-3 text-cream-dim opacity-90">Tap a card for details.</p>
        </Reveal>

        <div className="grid auto-rows-[minmax(220px,auto)] grid-cols-1 gap-4 md:grid-cols-3">
          {mainProjects.map((project, i) => (
            <Reveal kind="scale" delay={(i % 3) * 0.08} key={project.slug} className="h-full">
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>

        <div className="mt-10 border-t border-[var(--line)]">
          {smallProjects.map((project, i) => (
            <Reveal key={project.slug} delay={i * 0.05}>
              <ProjectLineItem project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
