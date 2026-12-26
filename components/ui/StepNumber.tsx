/** The yellow numbered marker used wherever the site lists steps. */
export function StepNumber({ n, className = "" }: { n: number; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`grid size-9 shrink-0 place-items-center rounded-full bg-signal text-[15px] font-bold text-ink ${className}`}
    >
      {n}
    </span>
  );
}
