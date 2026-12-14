import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, getProject } from "@/lib/projects";
import { ProjectIcon } from "@/lib/icons";
import { Reveal } from "@/components/Reveal";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: `${project.title} | Shravya Gadupuri`,
    description: project.summary,
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <article className="px-[var(--gutter)] py-[clamp(3rem,7vw,6rem)]">
      <div className="mx-auto max-w-[840px]">
        <Reveal>
          <Link href="/#work" className="text-sm text-cream-dim hover:text-cream">
            ← Back to work
          </Link>
        </Reveal>

        <Reveal delay={0.05} className="mt-6">
          <p className="mb-3 text-sm uppercase tracking-wide text-maroon-bright">{project.tag}</p>
          <h1 className="font-serif text-[clamp(2rem,5vw,3.25rem)] font-semibold leading-[1.05]">
            {project.title}
          </h1>
        </Reveal>

        <Reveal delay={0.1} className="mt-8 overflow-hidden rounded-2xl border border-[var(--line-strong)]">
          {project.image ? (
            <div className="relative aspect-[16/10] w-full">
              <Image
                src={project.image}
                alt={project.imageAlt ?? ""}
                fill
                sizes="(min-width: 1024px) 840px, 100vw"
                className="object-cover"
                priority
              />
            </div>
          ) : (
            <div className="flex aspect-[16/10] w-full items-center justify-center bg-[rgba(242,234,219,0.03)]">
              <ProjectIcon icon={project.slug} className="h-24 w-24 text-maroon-bright" />
            </div>
          )}
        </Reveal>

        <Reveal delay={0.15} className="measure mt-10 text-lg leading-relaxed text-cream-dim">
          <p>{project.summary}</p>
        </Reveal>

        {project.approach && project.approach.length > 0 ? (
          <Reveal delay={0.2} className="mt-10">
            <h2 className="font-serif text-xl font-medium">What I built</h2>
            <ul className="mt-4 space-y-3">
              {project.approach.map((item) => (
                <li key={item} className="flex gap-3 text-cream-dim">
                  <span className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-maroon-bright" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        ) : null}

        {project.impact ? (
          <Reveal delay={0.25} className="mt-10 rounded-2xl border border-[var(--line)] p-6">
            <h2 className="font-serif text-xl font-medium">Impact</h2>
            <p className="mt-3 text-cream-dim">{project.impact}</p>
          </Reveal>
        ) : null}

        <Reveal delay={0.3} className="mt-10">
          <h2 className="font-serif text-xl font-medium">Stack</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {project.metric ? (
              <li className="rounded-full border border-maroon-bright px-3 py-1 text-sm text-maroon-bright">
                {project.metric}
              </li>
            ) : null}
            {project.stack.map((tech) => (
              <li key={tech} className="rounded-full border border-[var(--line)] px-3 py-1 text-sm text-cream-dim">
                {tech}
              </li>
            ))}
          </ul>
        </Reveal>

        {project.repo ? (
          <Reveal delay={0.35} className="mt-10">
            <a
              href={project.repo}
              target="_blank"
              rel="noopener"
              className="inline-block rounded-full bg-maroon-bright px-6 py-3 text-sm font-medium transition-colors hover:bg-maroon"
            >
              View on GitHub
            </a>
          </Reveal>
        ) : null}
      </div>
    </article>
  );
}
