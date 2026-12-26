import type { ReactNode } from "react";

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
    <div className={`grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-8 ${className}`}>
      <h2 id={id} className="headline headline-section lg:col-span-7">
        {title}
      </h2>
      {intro && (
        <p className="max-w-xl text-lg leading-relaxed text-pretty text-fg-soft lg:col-span-4 lg:col-start-9 lg:pb-1.5">
          {intro}
        </p>
      )}
    </div>
  );
}
