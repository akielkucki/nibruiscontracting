import Image from "next/image";
import type { ReactNode } from "react";
import poster from "@/assets/hero/hero-poster.jpg";
import { EstimateForm } from "@/components/forms/EstimateForm";
import { CallButton, EstimateButton } from "@/components/ui/Cta";
import { HeroVideo } from "./HeroVideo";

/**
 * Home first screen: full-bleed footage of a finished room under the transparent header,
 * headline and call button on the left, the quote form on the right. Nothing else.
 * Phones: the footage fills the first screen with the text at the bottom; the form follows below it,
 * so a yellow button under the intro jumps to it.
 */
export function HomeHero({ title, intro, source }: { title: string; intro: ReactNode; source: string }) {
  return (
    <section aria-labelledby="hero-title" className="tone-dark relative isolate -mt-[calc(5rem+1px)] bg-ink">
      {/* Pulled up under the sticky header (its height plus its 1px bottom border). */}
      <div className="absolute inset-x-0 top-0 -z-10 h-svh overflow-hidden lg:h-full">
        <Image
          src={poster}
          alt=""
          fill
          preload
          fetchPriority="high"
          sizes="100vw"
          placeholder="blur"
          className="object-cover"
        />
        <HeroVideo />
        {/* Scrims for legibility: darkest behind the text, fading into the black band below. */}
        <div aria-hidden="true" className="absolute inset-0 bg-linear-to-r from-ink/85 via-ink/60 to-ink/30" />
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-40 bg-linear-to-b from-ink/60 to-transparent" />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-2/3 bg-linear-to-t from-ink to-transparent" />
      </div>

      <div className="container-page grid gap-x-8 lg:min-h-svh lg:grid-cols-12 lg:items-center lg:pt-24 lg:pb-12">
        <div className="flex min-h-svh flex-col justify-end pt-28 pb-12 sm:pb-16 lg:col-span-7 lg:min-h-0 lg:py-12">
          <h1 id="hero-title" className="headline text-[clamp(3.25rem,1.9rem+5.4vw,6.5rem)]">
            {title}
          </h1>
          <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-pretty text-fg-soft sm:text-xl">{intro}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:gap-4">
            <EstimateButton href="#quote" className="lg:hidden" />
            <CallButton />
          </div>
        </div>

        <div className="pb-20 lg:col-span-5 lg:pb-0 xl:col-span-4 xl:col-start-9">
          <div id="quote" className="quote-target tone-light scroll-mt-24 rounded-3xl bg-surface p-6 sm:p-8">
            <EstimateForm
              source={source}
              title="Get a Free Estimate"
              subtitle="Four quick fields. A project lead calls you back to book an on-site visit."
            />
          </div>
        </div>
      </div>
    </section>
  );
}
