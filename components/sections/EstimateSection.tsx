import { EstimateForm } from "@/components/forms/EstimateForm";
import { textLink } from "@/components/ui/Cta";
import { NextSteps } from "@/components/ui/NextSteps";
import { site } from "@/lib/site";

/** Closing estimate section on every page: what happens next and how to reach us, beside the full form. */
export function EstimateSection({ source, defaultServices }: { source: string; defaultServices?: string[] }) {
  return (
    <section id="estimate" aria-labelledby="estimate-title" className="tone-dark bg-ink py-20 lg:py-28">
      <div className="container-page grid gap-14 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-5">
          <h2 id="estimate-title" className="headline headline-section">
            Request an Estimate
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-pretty text-fg-soft">
            Tell us about the project. A project lead will call {site.responseTime} to set up a free on-site visit, and
            you’ll receive a written, fixed-price quote.
          </p>

          <NextSteps className="mt-10" />

          <dl className="mt-10 grid gap-6 text-base sm:grid-cols-2">
            <div>
              <dt className="text-fg-muted">Phone</dt>
              <dd className="mt-1">
                <a href={site.phone.href} className={textLink}>
                  {site.phone.display}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-fg-muted">Hours</dt>
              <dd className="mt-1 font-semibold">{site.hoursShort}</dd>
            </div>
            <div>
              <dt className="text-fg-muted">Email</dt>
              <dd className="mt-1">
                <a href={`mailto:${site.email}`} className={textLink}>
                  {site.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-fg-muted">Service area</dt>
              <dd className="mt-1 font-semibold">{site.serviceArea}</dd>
            </div>
          </dl>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <div className="tone-light rounded-3xl bg-surface p-6 sm:p-10">
            <EstimateForm
              variant="full"
              source={source}
              defaultServices={defaultServices}
              title="Project Details"
              subtitle="Only your name, phone and ZIP are required."
            />
          </div>
        </div>
      </div>
    </section>
  );
}
