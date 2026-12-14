"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useRef } from "react";
import { MagneticButton } from "./MagneticButton";

export function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, prefersReducedMotion ? 0 : 160]);

  return (
    <header
      ref={ref}
      id="top"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden px-[var(--gutter)] pb-20 pt-28"
    >
      <motion.span
        aria-hidden="true"
        style={{ y: parallaxY }}
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 -translate-x-1/2 -translate-y-1/2 select-none font-serif text-[38vw] font-semibold leading-none text-[rgba(242,234,219,0.035)]"
      >
        SG
      </motion.span>

      <div className="mx-auto grid w-full max-w-[1280px] grid-cols-1 items-center gap-16 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <h1 className="font-serif text-[clamp(2.75rem,8vw,5.5rem)] font-semibold leading-[1.02] tracking-tight">
            <span className="block overflow-hidden">
              <motion.span
                className="block"
                initial={prefersReducedMotion ? false : { y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.9, ease: [0.16, 0.84, 0.2, 1], delay: 0.1 }}
              >
                Shravya
              </motion.span>
            </span>
            <span className="block overflow-hidden text-maroon-bright">
              <motion.span
                className="block"
                initial={prefersReducedMotion ? false : { y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.9, ease: [0.16, 0.84, 0.2, 1], delay: 0.22 }}
              >
                Gadupuri
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 0.84, 0.2, 1], delay: 0.45 }}
            className="mt-6 max-w-[34rem] text-lg text-cream-dim sm:text-xl"
          >
            Turning complexity into systems that ship.
          </motion.p>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 0.84, 0.2, 1], delay: 0.6 }}
            className="mt-8"
          >
            <p className="max-w-[30rem] text-cream-dim">
              Project Coordinator, KaarTech.
              <br />
              Building toward Product &amp; Engineering Management.
            </p>
            <div className="mt-7 flex flex-wrap gap-4">
              <MagneticButton>
                <a
                  href="#work"
                  className="inline-block rounded-full bg-maroon-bright px-6 py-3 text-sm font-medium text-cream transition-colors hover:bg-maroon"
                >
                  View Work
                </a>
              </MagneticButton>
              <MagneticButton>
                <a
                  href="/Shravya%20CV.pdf"
                  download
                  className="inline-block rounded-full border border-[var(--line-strong)] px-6 py-3 text-sm font-medium transition-colors hover:border-cream"
                >
                  Download Résumé
                </a>
              </MagneticButton>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.16, 0.84, 0.2, 1], delay: 0.3 }}
          className="relative mx-auto w-full max-w-[320px]"
        >
          <div
            className="relative overflow-hidden border border-[var(--line-strong)] bg-charcoal-deep"
            style={{ aspectRatio: "651 / 1024", borderRadius: "160px 160px 12px 12px" }}
          >
            <Image
              src="/img/portrait-cutout.png"
              alt="Shravya Gadupuri"
              fill
              sizes="(min-width: 1024px) 320px, 60vw"
              className="object-cover object-top"
              priority
            />
          </div>
          <span className="mt-3 block text-center font-script text-2xl text-cream-dim">Shravya</span>
        </motion.div>
      </div>
    </header>
  );
}
