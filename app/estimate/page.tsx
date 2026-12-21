import type { Metadata } from "next";
import { FadeIn } from "@/components/motion/Effects";
import { EstimateForm } from "@/components/forms/EstimateForm";
import { promises, steps } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Request an Estimate: Drywall, Painting, Flooring, Electrical & HVAC",
  description: `Request a free, no-obligation on-site estimate from ${site.name} in ${site.county}. We call back within ${site.responseTime}. Or call ${site.phone.display}.`,
  alternates: { canonical: "/estimate" },
};

/** The dedicated funnel page: form first, the call option beside it, nothing else competing. */
export default function EstimatePage() {
  return (
    <div className="container-page pt-8 pb-24 sm:pt-12 lg:pt-14 lg:pb-32">
      <FadeIn className="max-w-3xl">
        <h1 className="headline text-[40px] sm:text-6xl xl:text-[68px]">Request an Estimate</h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft sm:text-xl">
          Tell us a little about the project. A project lead (not a call center) will call within {site.responseTime}{" "}
          to set up your free on-site visit.
        </p>
      </FadeIn>

      <div className="mt-12 grid gap-14 lg:mt-16 lg:grid-cols-12 lg:gap-8">
        <FadeIn delay={0.1} className="lg:col-span-7">
          <div id="form" className="scroll-mt-28 border border-t-[3px] border-rule border-t-signal bg-surface p-6 sm:p-10">
            <EstimateForm variant="full" source="estimate-page" title="Project details" subtitle="Only your name, phone and ZIP are required." />
          </div>
        </FadeIn>

        <FadeIn delay={0.2} className="lg:col-span-4 lg:col-start-9">
          <div className="border-t border-ink pt-6">
            <p className="text-[15px] text-ink-muted">Prefer to talk?</p>
            <a href={site.phone.href} className="headline mt-2 block text-3xl hover:text-ink-soft">
              {site.phone.display}
            </a>
            <dl className="mt-4 space-y-1 text-[15px]">
              {site.hours.map((h) => (
                <div key={h.days} className="flex justify-between">
                  <dt className="text-ink-muted">{h.days}</dt>
                  <dd className="font-semibold text-ink">{h.time}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="mt-12">
            <h2 className="headline text-xl">What happens next</h2>
            <ol className="mt-6 border-t border-ink">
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
          </div>

          <ul className="mt-12 border-t border-rule text-[15px]">
            {[site.license, ...promises.map((p) => p.title)].map((t) => (
              <li key={t} className="border-b border-rule py-3.5 font-medium text-ink">
                {t}
              </li>
            ))}
          </ul>
        </FadeIn>
      </div>
    </div>
  );
}
