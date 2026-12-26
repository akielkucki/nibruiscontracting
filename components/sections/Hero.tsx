import Image from "next/image";
import type { ReactNode } from "react";
import { EstimateForm } from "@/components/forms/EstimateForm";
import { CallButton, EstimateButton } from "@/components/ui/Cta";
import type { Photo } from "@/lib/images";

/**
 * Service-page first screen: a direct headline and a large photo on the left, the quote form on
 * the right (the home page uses HomeHero). The form's yellow button is the single primary action
 * on desktop; on phones a button under the intro jumps to the form.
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
    <section aria-labelledby="hero-title" className="tone-dark bg-ink pt-8 pb-20 lg:pt-12 lg:pb-28">
      <div className="container-page grid gap-x-8 gap-y-14 lg:grid-cols-12">
        <div className="lg:col-span-7 xl:col-span-8">
          {breadcrumb}
          <h1 id="hero-title" className="headline headline-page">
            {title}
          </h1>
          <p className="mt-6 max-w-[42rem] text-lg leading-relaxed text-pretty text-fg-soft sm:text-xl">{intro}</p>

          {highlights && (
            <ul className="mt-8 grid max-w-[42rem] border-t border-line sm:grid-cols-2 sm:gap-x-8">
              {highlights.map((h) => (
                <li key={h} className="border-b border-line py-3.5 text-base font-medium">
                  {h}
                </li>
              ))}
            </ul>
          )}

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:gap-4">
            <EstimateButton href="#quote" className="lg:hidden" />
            <CallButton />
          </div>

          <figure className="mt-10 lg:mt-12">
            <div className="relative aspect-[6/5] overflow-hidden rounded-2xl bg-white/10 lg:aspect-[4/3]">
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                preload
                fetchPriority="high"
                quality={90}
                sizes="(min-width: 1360px) 844px, (min-width: 1024px) 60vw, 100vw"
                className="object-cover object-[50%_40%]"
              />
              {photoLabel && <PhotoTag label={photoLabel} />}
            </div>
            {photoCaption && <figcaption className="mt-3 text-[15px] text-fg-muted">{photoCaption}</figcaption>}
          </figure>
        </div>

        <div className="lg:col-span-5 xl:col-span-4">
          <div id="quote" className="quote-target tone-light scroll-mt-24 rounded-3xl bg-surface p-6 sm:p-8 lg:sticky lg:top-26">
            <EstimateForm
              source={source}
              defaultServices={defaultServices}
              title="Get a Free Estimate"
              subtitle="Four quick fields. A project lead calls you back to book an on-site visit."
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/** Corner label on project photos: yellow for finished work, white for work in progress. */
export function PhotoTag({ label }: { label: string }) {
  return (
    <span
      className={`absolute top-4 left-4 rounded-full px-4 py-2 text-sm leading-none font-semibold text-ink ${
        label === "After" ? "bg-signal" : "bg-white"
      }`}
    >
      {label}
    </span>
  );
}
