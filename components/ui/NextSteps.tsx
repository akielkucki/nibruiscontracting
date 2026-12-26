import { StepNumber } from "@/components/ui/StepNumber";
import { steps } from "@/lib/content";

/** The first three process steps, listed beside an estimate form. */
export function NextSteps({ className = "" }: { className?: string }) {
  return (
    <ol className={`border-t border-line ${className}`}>
      {steps.slice(0, 3).map((s, i) => (
        <li key={s.title} className="flex gap-5 border-b border-line py-5">
          <StepNumber n={i + 1} />
          <span>
            <span className="block pt-1.5 text-lg leading-snug font-semibold">{s.title}</span>
            <span className="mt-1.5 block text-[15px] leading-relaxed text-fg-soft">{s.body}</span>
          </span>
        </li>
      ))}
    </ol>
  );
}
