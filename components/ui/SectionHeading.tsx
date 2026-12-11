import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/Reveal";

/**
 * One clear heading per section, no eyebrow. On large screens the optional intro
 * sits in the right-hand columns of the same 12-column grid, aligned to the heading's baseline.
 */
export function SectionHeading({
  id,
  title,
  intro,
  className = "",
}: {
  id?: string;
  title: ReactNode;
  intro?: ReactNode;
  className?: string;
}) {
  return (
    <Reveal className={`grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-8 ${className}`}>
      <h2 id={id} className="headline text-[34px] sm:text-5xl lg:col-span-7 lg:text-[56px]">
        {title}
      </h2>
      {intro && (
        <p className="max-w-xl text-lg leading-relaxed text-pretty text-ink-soft lg:col-span-4 lg:col-start-9 lg:pb-1.5">
          {intro}
        </p>
      )}
    </Reveal>
  );
}
