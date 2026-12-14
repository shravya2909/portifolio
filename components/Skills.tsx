import type { ReactNode } from "react";
import { skillColumns } from "@/lib/skills";
import { Reveal } from "./Reveal";

const COLUMN_ICON: Record<string, ReactNode> = {
  delivery: (
    <svg viewBox="0 0 40 40" fill="none">
      <circle cx="20" cy="20" r="15" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="20" cy="20" r="4" fill="currentColor" />
      <path d="M20 5V11M20 29V35M5 20H11M29 20H35" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  ),
  enterprise: (
    <svg viewBox="0 0 40 40" fill="none">
      <rect x="8" y="6" width="24" height="8" rx="1" stroke="currentColor" strokeWidth="1.5" />
      <rect x="8" y="16" width="24" height="8" rx="1" stroke="currentColor" strokeWidth="1.5" />
      <rect x="8" y="26" width="24" height="8" rx="1" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  ),
  technical: (
    <svg viewBox="0 0 40 40" fill="none">
      <path d="M14 12L6 20L14 28" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M26 12L34 20L26 28" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M22 8L18 32" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  ),
};

export function Skills() {
  return (
    <section id="skills" className="bg-cream px-[var(--gutter)] py-[clamp(3.5rem,8vw,7rem)] text-ink">
      <div className="mx-auto max-w-[1280px]">
        <Reveal className="mb-[clamp(2rem,5vw,3.5rem)] max-w-[40rem]">
          <p className="mb-2 text-sm font-semibold tracking-wide text-maroon-bright">What I Do</p>
          <h2 className="font-serif text-[clamp(2rem,4.5vw,3rem)] font-semibold">Where I add value</h2>
        </Reveal>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          {skillColumns.map((col, i) => (
            <Reveal delay={i * 0.1} key={col.title}>
              <span className="mb-3 inline-flex h-10 w-10 text-maroon-bright">{COLUMN_ICON[col.icon]}</span>
              <h3 className="font-serif text-xl font-medium">{col.title}</h3>
              <p className="mt-1 text-sm text-[var(--color-ink-soft)]">{col.description}</p>
              <ul className="mt-4 space-y-2 text-sm">
                {col.tags.map((tag) => (
                  <li key={tag} className="border-b border-[var(--line-on-cream)] pb-2">
                    {tag}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
