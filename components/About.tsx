import { Reveal } from "./Reveal";
import { SectionIcon } from "@/lib/icons";

export function About() {
  return (
    <section id="about" className="bg-cream px-[var(--gutter)] py-[clamp(3.5rem,8vw,7rem)] text-ink">
      <div className="mx-auto max-w-[1280px]">
        <Reveal className="mb-[clamp(2rem,5vw,3.5rem)] max-w-[40rem]">
          <span className="mb-3 inline-flex h-[26px] w-[26px] text-maroon-bright">
            <SectionIcon icon="about" className="h-full w-full" />
          </span>
          <p className="mb-2 text-sm font-semibold tracking-wide text-maroon-bright">About</p>
          <h2 className="font-serif text-[clamp(2rem,4.5vw,3rem)] font-semibold">How I got here</h2>
        </Reveal>

        <div className="measure space-y-5 text-base leading-relaxed sm:text-lg">
          <Reveal>
            <p className="font-serif text-xl font-medium sm:text-2xl">
              Hi, I&apos;m Shravya. I&apos;m the one who shows up to a mess and, a few weeks later, leaves a
              system in its place. Order from chaos is the part of this work I love most.
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <p>
              I started in machine learning at <strong>Spydx</strong>, learning how ML concepts get applied
              to real projects. Then I moved into SAP as an <strong>SAP analyst intern</strong>, learning how
              it&apos;s used, why it&apos;s sold, and the business case behind it.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <p>
              At <strong>Ktern</strong>, KaarTech&apos;s AI product arm, I worked with enterprise clients on
              where AI agents could take manual effort off a team&apos;s plate. Now, as{" "}
              <strong>Project Coordinator at KaarTech</strong>, I own delivery and the client relationship
              across three UK &amp; Ireland accounts: BAE Systems, Ramsay Health Care and Life Health Foods.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <p>
              It wasn&apos;t a random walk. Each stage gave me the skill for the next, and it points at{" "}
              <strong>project, product or engineering management</strong>. Outside work I&apos;m a
              jack-of-all-trades: music, writing, photography, DIY and design. Chennai born and raised, and
              it shows.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
