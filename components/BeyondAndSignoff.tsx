import { Reveal } from "./Reveal";
import { SectionIcon } from "@/lib/icons";

export function Beyond() {
  return (
    <section id="beyond" className="bg-cream px-[var(--gutter)] py-[clamp(3.5rem,8vw,7rem)] text-ink">
      <div className="mx-auto max-w-[1280px]">
        <Reveal className="mb-6 max-w-[40rem]">
          <span className="mb-3 inline-flex h-[26px] w-[26px] text-maroon-bright">
            <SectionIcon icon="beyond" className="h-full w-full" />
          </span>
          <p className="mb-2 text-sm font-semibold tracking-wide text-maroon-bright">Beyond the Desk</p>
          <h2 className="font-serif text-[clamp(2rem,4.5vw,3rem)] font-semibold">A little more about me</h2>
        </Reveal>
        <Reveal delay={0.05}>
          <p className="measure text-lg leading-relaxed">
            Long before status reports, I was signing up for every arts, craft and debate competition,
            through school and college, and winning across all three. If something looked like a new skill
            or just fun, I was usually the first to try it.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

export function Signoff() {
  return (
    <section className="bg-charcoal px-[var(--gutter)] py-[clamp(4rem,9vw,8rem)] text-center">
      <Reveal kind="scale">
        <p className="mx-auto max-w-[36rem] font-serif text-2xl sm:text-3xl">
          Wanna say hi or connect over deadlines and sprints? Drop a mail :)
        </p>
        <p className="mt-4 font-script text-3xl text-maroon-bright">Shravya</p>
      </Reveal>
    </section>
  );
}
