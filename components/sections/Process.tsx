import { SectionHeading } from "@/components/ui/SectionHeading";
import { StepNumber } from "@/components/ui/StepNumber";
import { steps } from "@/lib/content";

/** Four steps as white cards on the logo off-white. */
export function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="bg-paper-deep py-20 lg:py-28">
      <div className="container-page">
        <SectionHeading
          id="process-title"
          title="How It Works"
          intro="The same predictable process on every job, from the first call to the final walkthrough."
        />
        <ol className="mt-12 grid gap-3 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li key={step.title} className="flex flex-col rounded-2xl bg-surface p-6 lg:p-7">
              <StepNumber n={i + 1} />
              <h3 className="headline mt-10 text-2xl lg:mt-20">{step.title}</h3>
              <p className="mt-3 text-base leading-relaxed text-fg-soft">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
