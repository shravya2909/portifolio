import { getProject } from "@/lib/projects";
import { ProjectCard } from "./ProjectCard";
import { Reveal } from "./Reveal";

const FEATURED_SLUGS = ["sprint-health", "crispr", "jarvis"];

export function FeaturedWork() {
  const items = FEATURED_SLUGS.map(getProject).filter((p) => p !== undefined);

  return (
    <section id="featured" className="bg-charcoal px-[var(--gutter)] py-[clamp(3rem,7vw,5.5rem)]">
      <div className="mx-auto max-w-[1280px]">
        <Reveal kind="left" className="mb-10">
          <p className="mb-2 text-sm font-semibold tracking-wide text-cream-dim opacity-80">
            Featured Work
          </p>
          <h2 className="font-serif text-[clamp(1.75rem,4vw,2.5rem)] font-semibold">
            A few places to start
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {items.map((project, i) => (
            <Reveal kind="scale" delay={i * 0.1} key={project.slug}>
              <ProjectCard project={project} uniform />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-8">
          <a href="#work" className="text-sm text-cream-dim underline-offset-4 hover:text-cream hover:underline">
            See the full body of work →
          </a>
        </Reveal>
      </div>
    </section>
  );
}
