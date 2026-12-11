"use client";

import { motion, type Variants } from "motion/react";
import type { ReactNode } from "react";

const EASE = [0.22, 1, 0.36, 1] as const;

type Tag = "div" | "li" | "article" | "section" | "ul" | "ol" | "span" | "p" | "figure";

const itemVariants = (y: number): Variants => ({
  hidden: { opacity: 0, y },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
});

/** Fades and lifts its content into place the first time it scrolls into view. */
export function Reveal({
  children,
  className,
  as = "div",
  delay = 0,
  y = 20,
  amount = 0.25,
}: {
  children: ReactNode;
  className?: string;
  as?: Tag;
  delay?: number;
  y?: number;
  amount?: number;
}) {
  const Comp = motion[as] as typeof motion.div;
  return (
    <Comp
      data-reveal
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: 0.7, ease: EASE, delay }}
    >
      {children}
    </Comp>
  );
}

/** Parent that staggers its <RevealItem> children in sequence. */
export function RevealGroup({
  children,
  className,
  as = "div",
  stagger = 0.08,
  amount = 0.15,
}: {
  children: ReactNode;
  className?: string;
  as?: Tag;
  stagger?: number;
  amount?: number;
}) {
  const Comp = motion[as] as typeof motion.div;
  return (
    <Comp
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger } } }}
    >
      {children}
    </Comp>
  );
}

export function RevealItem({
  children,
  className,
  as = "div",
  y = 20,
}: {
  children: ReactNode;
  className?: string;
  as?: Tag;
  y?: number;
}) {
  const Comp = motion[as] as typeof motion.div;
  return (
    <Comp data-reveal className={className} variants={itemVariants(y)}>
      {children}
    </Comp>
  );
}
