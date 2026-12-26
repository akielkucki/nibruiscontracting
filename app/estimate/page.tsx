import type { Metadata } from "next";
import { EstimateForm } from "@/components/forms/EstimateForm";
import { NextSteps } from "@/components/ui/NextSteps";
import { promises } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Request an Estimate: Drywall, Painting, Flooring, Electrical & HVAC",
  description: `Request a free, no-obligation on-site estimate from ${site.name} in ${site.county}. We call back ${site.responseTime}. Or call ${site.phone.display}.`,
  alternates: { canonical: "/estimate" },
};

/** The dedicated funnel page: form first, the call option beside it, nothing else competing. */
export default function EstimatePage() {
  return (
    <div className="tone-dark bg-ink pt-8 pb-20 lg:pt-12 lg:pb-28">
      <div className="container-page">
        <h1 className="headline headline-page">Request an Estimate</h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-pretty text-fg-soft sm:text-xl">
          Tell us a little about the project. A project lead (not a call center) will call {site.responseTime} to set up
          your free on-site visit.
        </p>

        <div className="mt-12 grid gap-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <div id="form" className="quote-target tone-light scroll-mt-24 rounded-3xl bg-surface p-6 sm:p-10">
              <EstimateForm
                variant="full"
                source="estimate-page"
                title="Project Details"
                subtitle="Only your name, phone and ZIP are required."
              />
            </div>
          </div>

          <div className="lg:col-span-4 lg:col-start-9">
            <p className="text-base text-fg-muted">Prefer to talk?</p>
            <a href={site.phone.href} className="headline mt-1 block text-4xl transition-colors hover:text-fg-soft">
              {site.phone.display}
            </a>
            <dl className="mt-5 space-y-1.5 text-base">
              {site.hours.map((h) => (
                <div key={h.days} className="flex justify-between">
                  <dt className="text-fg-muted">{h.days}</dt>
                  <dd className="font-semibold">{h.time}</dd>
                </div>
              ))}
            </dl>

            <h2 className="headline mt-12 text-[28px]">What Happens Next</h2>
            <NextSteps className="mt-6" />

            <ul className="mt-12 border-t border-line text-base font-medium">
              {[site.license, ...promises.map((p) => p.title)].map((t) => (
                <li key={t} className="border-b border-line py-3.5">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
