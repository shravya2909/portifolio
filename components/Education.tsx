"use client";

import { useState } from "react";
import { education, dataAiCertifications, claudeTrackCourses } from "@/lib/education";
import { Reveal } from "./Reveal";
import { SectionIcon } from "@/lib/icons";

export function Education() {
  const [showClaudeTrack, setShowClaudeTrack] = useState(false);

  return (
    <section id="education" className="bg-charcoal-deep px-[var(--gutter)] py-[clamp(3.5rem,8vw,7rem)]">
      <div className="mx-auto max-w-[1280px]">
        <Reveal className="mb-[clamp(2rem,5vw,3.5rem)] max-w-[40rem]">
          <span className="mb-3 inline-flex h-[26px] w-[26px] text-cream-dim opacity-60">
            <SectionIcon icon="education" className="h-full w-full" />
          </span>
          <p className="mb-2 text-sm font-semibold tracking-wide text-cream-dim opacity-80">
            Education &amp; Certifications
          </p>
          <h2 className="font-serif text-[clamp(2rem,4.5vw,3rem)] font-semibold">Foundations</h2>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {education.map((item, i) => (
            <Reveal kind="left" delay={i * 0.08} key={item.title}>
              <h3 className="font-serif text-xl font-medium">{item.title}</h3>
              <p className="mt-1 text-sm text-cream-dim">{item.org}</p>
              <p className="mt-1 text-sm text-cream-dim opacity-70">{item.date}</p>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-14">
          <h3 className="mb-4 font-serif text-lg font-medium">Data &amp; AI Fundamentals</h3>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {dataAiCertifications.map((cert) => (
              <div key={cert.name} className="rounded-xl border border-[var(--line)] p-4">
                <p className="text-sm font-medium">{cert.name}</p>
                <p className="mt-1 text-xs text-cream-dim">{cert.issuer}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.1} className="mt-10">
          <button
            onClick={() => setShowClaudeTrack((v) => !v)}
            aria-expanded={showClaudeTrack}
            className="flex w-full items-center justify-between gap-4 rounded-xl border border-[var(--line)] p-4 text-left"
          >
            <span className="font-serif text-lg font-medium">Anthropic / Claude Learning Track</span>
            <span className="shrink-0 text-xs text-cream-dim">12 courses</span>
          </button>
          {showClaudeTrack ? (
            <div className="mt-4">
              <p className="mb-3 text-sm text-cream-dim">
                Completed as part of a mandatory GE26 intern learning track.
              </p>
              <div className="flex flex-wrap gap-2">
                {claudeTrackCourses.map((course) => (
                  <span
                    key={course}
                    className="rounded-full border border-[var(--line)] px-3 py-1 text-xs text-cream-dim"
                  >
                    {course}
                  </span>
                ))}
              </div>
            </div>
          ) : null}
        </Reveal>
      </div>
    </section>
  );
}
