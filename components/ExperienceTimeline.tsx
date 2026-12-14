"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { experience } from "@/lib/experience";
import { Reveal } from "./Reveal";
import { SectionIcon } from "@/lib/icons";

export function ExperienceTimeline() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.75", "end 0.4"],
  });
  const railScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="experience" className="bg-charcoal-deep px-[var(--gutter)] py-[clamp(3.5rem,8vw,7rem)]">
      <div className="mx-auto max-w-[1280px]">
        <Reveal className="mb-[clamp(2rem,5vw,3.5rem)] max-w-[40rem]">
          <span className="mb-3 inline-flex h-[26px] w-[26px] text-cream-dim opacity-60">
            <SectionIcon icon="experience" className="h-full w-full" />
          </span>
          <p className="mb-2 text-sm font-semibold tracking-wide text-cream-dim opacity-80">Experience</p>
          <h2 className="font-serif text-[clamp(2rem,4.5vw,3rem)] font-semibold">Where I&apos;ve worked</h2>
        </Reveal>

        <div className="relative pl-8 sm:pl-10">
          <span
            aria-hidden="true"
            className="absolute left-0 top-1 h-[calc(100%-0.5rem)] w-px bg-[var(--line)] sm:left-1"
          />
          <motion.span
            aria-hidden="true"
            style={{ scaleY: railScale }}
            className="absolute left-0 top-1 h-[calc(100%-0.5rem)] w-px origin-top bg-maroon-bright sm:left-1"
          />

          <ol ref={ref} className="flex flex-col gap-10">
            {experience.map((item, i) => (
              <Reveal as="li" kind="left" delay={i * 0.04} key={item.role + item.org}>
                <div className="relative -ml-8 pl-8 sm:-ml-10 sm:pl-10">
                  <span
                    aria-hidden="true"
                    className="absolute left-[-3px] top-1.5 h-2 w-2 rounded-full bg-maroon-bright sm:left-[1px]"
                  />
                  <div className="mb-1 flex flex-wrap items-baseline gap-2 text-sm text-cream-dim">
                    <span>{item.date}</span>
                    {item.current ? (
                      <span className="rounded-full bg-[rgba(110,27,35,0.3)] px-2 py-0.5 text-xs text-maroon-bright">
                        Current
                      </span>
                    ) : null}
                  </div>
                  <h3 className="font-serif text-xl font-medium">{item.role}</h3>
                  <p className="mb-2 text-sm text-maroon-bright">{item.org}</p>
                  <p className="max-w-[48ch] text-cream-dim">{item.description}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
