"use client";

import { motion, useScroll } from "motion/react";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <div className="fixed left-0 top-0 z-[60] h-[3px] w-full bg-transparent" aria-hidden="true">
      <motion.span
        className="block h-full origin-left bg-maroon-bright"
        style={{ scaleX: scrollYProgress }}
      />
    </div>
  );
}
