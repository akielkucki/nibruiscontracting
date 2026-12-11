import { Reveal } from "@/components/motion/Reveal";
import { EstimateForm } from "@/components/forms/EstimateForm";
import { steps } from "@/lib/content";
import { site } from "@/lib/site";

/** Closing estimate section on every page: what happens next and how to reach us, beside the full form. */
export function EstimateSection({ source, defaultServices }: { source: string; defaultServices?: string[] }) {
  return (
    <section id="estimate" aria-labelledby="estimate-title" className="border-t border-rule py-20 lg:py-28">
      <div className="container-page grid gap-14 lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:col-span-5">
          <h2 id="estimate-title" className="headline text-[34px] sm:text-5xl lg:text-[56px]">
            Request an Estimate
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-pretty text-ink-soft">
            Tell us about the project. A project lead will call within {site.responseTime} to set up a free on-site
            visit, and you’ll receive a written, fixed-price quote.
          </p>

          <ol className="mt-12 border-t border-ink">
            {steps.slice(0, 3).map((s, i) => (
              <li key={s.title} className="grid grid-cols-[3rem_1fr] border-b border-rule py-5">
                <span className="label-caps pt-1.5 tracking-[0.1em] text-ink-muted">{String(i + 1).padStart(2, "0")}</span>
                <span>
                  <span className="block font-semibold text-ink">{s.title}</span>
                  <span className="mt-1 block text-[15px] leading-relaxed text-ink-soft">{s.body}</span>
                </span>
              </li>
            ))}
          </ol>

          <dl className="mt-12 grid gap-6 text-[15px] sm:grid-cols-2">
            <div>
              <dt className="text-ink-muted">Phone</dt>
              <dd className="mt-1">
                <a href={site.phone.href} className="headline text-xl hover:text-ink-soft">
                  {site.phone.display}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-ink-muted">Hours</dt>
              <dd className="mt-1 font-semibold text-ink">{site.hoursShort}</dd>
            </div>
            <div>
              <dt className="text-ink-muted">Email</dt>
              <dd className="mt-1">
                <a href={`mailto:${site.email}`} className="font-semibold text-ink underline decoration-rule underline-offset-4 hover:decoration-ink">
                  {site.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-ink-muted">Service area</dt>
              <dd className="mt-1 font-semibold text-ink">{site.serviceArea}</dd>
            </div>
          </dl>
        </Reveal>

        <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
          <div className="border border-t-[3px] border-rule border-t-signal bg-surface p-6 sm:p-10">
            <EstimateForm
              variant="full"
              source={source}
              defaultServices={defaultServices}
              title="Project details"
              subtitle="Only your name, phone and ZIP are required."
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
