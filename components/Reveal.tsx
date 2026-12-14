"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import type { ReactNode } from "react";

type RevealKind = "up" | "left" | "scale";

const variantsFor = (kind: RevealKind): Variants => {
  switch (kind) {
    case "left":
      return {
        hidden: { opacity: 0, x: -24 },
        visible: { opacity: 1, x: 0 },
      };
    case "scale":
      return {
        hidden: { opacity: 0, scale: 0.96 },
        visible: { opacity: 1, scale: 1 },
      };
    case "up":
    default:
      return {
        hidden: { opacity: 0, y: 28 },
        visible: { opacity: 1, y: 0 },
      };
  }
};

export function Reveal({
  children,
  kind = "up",
  delay = 0,
  className,
  as: Tag = "div",
}: {
  children: ReactNode;
  kind?: RevealKind;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "span";
}) {
  const prefersReducedMotion = useReducedMotion();
  const MotionTag = motion[Tag];

  if (prefersReducedMotion) {
    const Static = Tag;
    return <Static className={className}>{children}</Static>;
  }

  return (
    <MotionTag
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "0px 0px -10% 0px", amount: 0.15 }}
      variants={variantsFor(kind)}
      transition={{ duration: 0.7, ease: [0.16, 0.84, 0.2, 1], delay }}
    >
      {children}
    </MotionTag>
  );
}
