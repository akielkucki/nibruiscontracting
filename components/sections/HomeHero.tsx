import Image from "next/image";
import type { ReactNode } from "react";
import poster from "@/assets/hero/hero-poster.jpg";
import { FadeIn } from "@/components/motion/Effects";
import { EstimateForm } from "@/components/forms/EstimateForm";
import { CallButton, EstimateButton } from "@/components/ui/Cta";
import { HeroVideo } from "./HeroVideo";

/**
 * Home first screen: full-bleed footage of a finished room under the transparent header,
 * headline and two actions on the left, the quote form on the right. Nothing else.
 * Phones: the footage fills the first screen with the text at the bottom; the form follows below it.
 */
export function HomeHero({ title, intro, source }: { title: string; intro: ReactNode; source: string }) {
  return (
    <section aria-labelledby="hero-title" className="relative isolate -mt-[calc(5rem+1px)] lg:-mt-[calc(6rem+1px)]">
      {/* Pulled up under the sticky header (its height plus its 1px bottom border). */}
      <div className="absolute inset-x-0 top-0 -z-10 h-svh overflow-hidden bg-ink lg:h-full">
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
        {/* Flat scrims for legibility: darkest behind the text, lighter toward the form. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-t from-ink/90 via-ink/50 to-ink/55 lg:bg-linear-to-r lg:from-ink/80 lg:via-ink/50 lg:to-ink/20"
        />
        <div aria-hidden="true" className="absolute inset-x-0 top-0 h-40 bg-linear-to-b from-ink/50 to-transparent" />
      </div>

      <div className="container-page grid gap-x-8 lg:min-h-svh lg:grid-cols-12 lg:items-center lg:pt-24 lg:pb-12">
        <div className="flex min-h-svh flex-col justify-end pt-28 pb-12 sm:pb-16 lg:col-span-7 lg:min-h-0 lg:py-12">
          <FadeIn>
            <h1 id="hero-title" className="headline text-[40px] text-paper sm:text-6xl xl:text-[72px]">
              {title}
            </h1>
            <p className="mt-6 max-w-[34rem] text-[17px] leading-relaxed text-pretty text-paper/80 sm:text-xl">
              {intro}
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:gap-4">
              <EstimateButton href="#quote" />
              <CallButton tone="dark" />
            </div>
          </FadeIn>
        </div>

        <FadeIn delay={0.15} className="pb-20 lg:col-span-5 lg:pb-0 xl:col-span-4 xl:col-start-9">
          <div
            id="quote"
            className="quote-target scroll-mt-28 mt-16 lg:mt-0 border border-t-2 border-rule border-t-signal bg-surface p-5 sm:p-8 lg:border-x-0 lg:border-b-0"
          >
            <EstimateForm
              source={source}
              submitTone="ink"
              title="Get a free estimate"
              subtitle="Four quick fields. A project lead calls you back to book an on-site visit."
            />
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
