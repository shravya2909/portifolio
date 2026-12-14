import { volunteering } from "@/lib/volunteering";
import { Reveal } from "./Reveal";
import { SectionIcon } from "@/lib/icons";

export function Volunteering() {
  return (
    <section
      id="volunteering"
      className="bg-gradient-to-b from-maroon to-maroon-deep px-[var(--gutter)] py-[clamp(3.5rem,8vw,7rem)]"
    >
      <div className="mx-auto max-w-[1280px]">
        <Reveal className="mb-[clamp(2rem,5vw,3.5rem)] max-w-[40rem]">
          <span className="mb-3 inline-flex h-[26px] w-[26px] text-cream-dim opacity-60">
            <SectionIcon icon="volunteering" className="h-full w-full" />
          </span>
          <p className="mb-2 text-sm font-semibold tracking-wide text-cream-dim opacity-80">
            Volunteering &amp; Teaching
          </p>
          <h2 className="font-serif text-[clamp(2rem,4.5vw,3rem)] font-semibold">Time given, not billed</h2>
        </Reveal>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
          {volunteering.map((item, i) => (
            <Reveal kind="left" delay={i * 0.06} key={item.title}>
              <h3 className="font-serif text-xl font-medium">{item.title}</h3>
              <p className="mt-1 text-sm text-cream-dim opacity-80">{item.meta}</p>
              <p className="mt-2 text-cream-dim">{item.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
