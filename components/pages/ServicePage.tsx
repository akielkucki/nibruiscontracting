import type { Metadata } from "next";
import Link from "next/link";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { BeforeAfter } from "@/components/sections/BeforeAfter";
import { EstimateSection } from "@/components/sections/EstimateSection";
import { Faq } from "@/components/sections/Faq";
import { Hero } from "@/components/sections/Hero";
import { Process } from "@/components/sections/Process";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { faqs as generalFaqs, projects } from "@/lib/content";
import { getService, services, type ServiceSlug } from "@/lib/services";
import { site } from "@/lib/site";

export function serviceMetadata(slug: ServiceSlug): Metadata {
  const service = getService(slug)!;
  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: { title: `${service.metaTitle} | ${site.name}`, description: service.metaDescription },
  };
}

/** Shared body for /services/drywall, /services/painting and /services/flooring. */
export function ServicePage({ slug }: { slug: ServiceSlug }) {
  const service = getService(slug)!;
  const others = services.filter((s) => s.slug !== service.slug);
  const related = projects.filter((p) => p.services.includes(service.slug));

  return (
    <>
      <Hero
        source={`service-${service.slug}-hero`}
        title={service.h1}
        intro={service.intro}
        highlights={service.highlights}
        photo={service.photo}
        photoLabel={service.photoLabel}
        photoCaption={service.photoCaption}
        defaultServices={[service.slug]}
        breadcrumb={
          <nav aria-label="Breadcrumb" className="mb-6 text-sm text-ink-muted">
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/" className="hover:text-ink">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/#services" className="hover:text-ink">
                  Services
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-ink">
                {service.name}
              </li>
            </ol>
          </nav>
        }
      />

      <section aria-labelledby="included-title" className="border-t border-rule py-20 lg:py-28">
        <div className="container-page">
          <SectionHeading
            id="included-title"
            title="What’s Included"
            intro={`Every ${service.name.toLowerCase()} job includes furniture moving, floor and surface protection, daily cleanup and a final walkthrough at no extra charge.`}
          />
          <RevealGroup as="ul" className="mt-14 grid border-t border-ink sm:grid-cols-2 sm:gap-x-8 lg:mt-20 lg:grid-cols-3">
            {service.includes.map((item) => (
              <RevealItem as="li" key={item.title} className="border-b border-rule py-8">
                <h3 className="headline text-xl">{item.title}</h3>
                <p className="mt-3 max-w-md text-[15px] leading-relaxed text-ink-soft">{item.body}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <BeforeAfter projects={related} />

      <Process />

      <Faq items={[...service.faqs, ...generalFaqs.slice(0, 3)]} title={`${service.name} Questions`} />

      <section aria-labelledby="other-title" className="border-t border-rule py-20 lg:py-28">
        <div className="container-page">
          <SectionHeading
            id="other-title"
            title="Other Services"
            intro="Bundled projects finish faster, with one schedule and one crew sequencing the work."
          />
          <ul className="mt-14 grid border-t border-ink md:grid-cols-2 lg:mt-20">
            {others.map((s, i) => (
              <li key={s.slug} className={`border-b border-rule ${i === 1 ? "md:border-l md:pl-8" : "md:pr-8"}`}>
                <Link href={`/services/${s.slug}`} className="group flex items-center justify-between gap-6 py-8">
                  <span>
                    <span className="headline block text-2xl">{s.title}</span>
                    <span className="mt-2 block text-[15px] text-ink-soft">{s.short}</span>
                  </span>
                  <Icon name="arrow" className="size-5 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <EstimateSection source={`service-${service.slug}-footer`} defaultServices={[service.slug]} />
    </>
  );
}
