import Image from "next/image";
import type { ReactNode } from "react";
import { FadeIn } from "@/components/motion/Effects";
import { EstimateForm } from "@/components/forms/EstimateForm";
import { EstimateButton } from "@/components/ui/Cta";
import type { Photo } from "@/lib/images";
import { site } from "@/lib/site";

/**
 * Service-page first screen: a direct headline and a large finished-project photo on the left,
 * the quote form on the side (the home page uses HomeHero). The form's yellow "Request an Estimate" button is the
 * single primary action on desktop; on phones a button under the intro jumps to the form.
 */
export function Hero({
  title,
  intro,
  photo,
  photoLabel,
  photoCaption,
  highlights,
  breadcrumb,
  defaultServices,
  source,
}: {
  title: string;
  intro: ReactNode;
  photo: Photo;
  photoLabel?: string;
  photoCaption?: string;
  highlights?: readonly string[];
  breadcrumb?: ReactNode;
  defaultServices?: string[];
  source: string;
}) {
  return (
    <section aria-labelledby="hero-title" className="pt-8 pb-20 sm:pt-12 lg:pt-12 lg:pb-28">
      <div className="container-page grid gap-x-8 gap-y-14 lg:grid-cols-12">
        <div className="lg:col-span-7 xl:col-span-8">
          <FadeIn>
            {breadcrumb}
            <h1 id="hero-title" className="headline text-[34px] sm:text-6xl xl:text-[64px]">
              {title}
            </h1>
            <p className="mt-5 max-w-[40rem] text-[17px] leading-relaxed text-pretty text-ink-soft sm:mt-6 sm:text-xl">{intro}</p>

            {highlights && (
              <ul className="mt-8 grid max-w-[40rem] border-t border-rule sm:grid-cols-2 sm:gap-x-8">
                {highlights.map((h) => (
                  <li key={h} className="border-b border-rule py-3 text-[15px] font-medium text-ink">
                    {h}
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6 xl:hidden">
              <EstimateButton href="#quote" className="lg:hidden" />
              <p className="text-[15px] text-ink-soft">
                Prefer to talk?{" "}
                <a
                  href={site.phone.href}
                  className="font-semibold whitespace-nowrap text-ink underline decoration-rule underline-offset-[6px] hover:decoration-ink"
                >
                  Call {site.phone.display}
                </a>
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={0.1} className="mt-10 lg:mt-12">
            <figure>
              <div className="relative aspect-[6/5] overflow-hidden bg-paper-deep">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  preload
                  fetchPriority="high"
                  quality={90}
                  sizes="(min-width: 1320px) 816px, (min-width: 1024px) 60vw, 100vw"
                  className="object-cover object-[50%_40%]"
                />
                {photoLabel && (
                  <span className="label-caps absolute top-0 left-0 bg-ink px-4 py-3 text-paper">{photoLabel}</span>
                )}
              </div>
              {photoCaption && <figcaption className="mt-3 text-sm text-ink-muted">{photoCaption}</figcaption>}
            </figure>
          </FadeIn>
        </div>

        <FadeIn delay={0.2} className="lg:col-span-5 xl:col-span-4">
          <div
            id="quote"
            className="quote-target scroll-mt-28 border border-t-[3px] border-rule border-t-signal bg-surface p-5 sm:p-8"
          >
            <EstimateForm
              source={source}
              defaultServices={defaultServices}
              title="Get a free estimate"
              subtitle="Four quick fields. A project lead calls you back to book an on-site visit."
            />
          </div>

        </FadeIn>
      </div>
    </section>
  );
}
