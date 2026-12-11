import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { steps } from "@/lib/content";

/** Four steps in flat columns under a single near-black rule. */
export function Process() {
  return (
    <section id="process" aria-labelledby="process-title" className="border-t border-rule py-20 lg:py-28">
      <div className="container-page">
        <SectionHeading
          id="process-title"
          title="How It Works"
          intro="The same predictable process on every job, from the first call to the final walkthrough."
        />
        <RevealGroup as="ol" className="mt-14 grid border-t border-ink sm:grid-cols-2 lg:mt-20 lg:grid-cols-4" stagger={0.1}>
          {steps.map((step, i) => (
            <RevealItem
              as="li"
              key={step.title}
              className="border-b border-rule py-8 sm:pr-8 lg:border-b-0 lg:border-l lg:py-10 lg:pl-8 lg:first:border-l-0 lg:first:pl-0"
            >
              <span className="label-caps text-ink-muted">Step {String(i + 1).padStart(2, "0")}</span>
              <h3 className="headline mt-5 text-xl">{step.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">{step.body}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
