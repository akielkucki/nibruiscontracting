import type { Metadata } from "next";
import Link from "next/link";
import { BeforeAfter } from "@/components/sections/BeforeAfter";
import { EstimateSection } from "@/components/sections/EstimateSection";
import { Faq } from "@/components/sections/Faq";
import { Hero } from "@/components/sections/Hero";
import { Process } from "@/components/sections/Process";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceTile } from "@/components/ui/ServiceTile";
import { faqs as generalFaqs, projects } from "@/lib/content";
import { getService, services, type ServiceSlug } from "@/lib/services";
import { site } from "@/lib/site";

export function serviceMetadata(slug: ServiceSlug): Metadata {
  const service = getService(slug)!;
  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: { canonical: `/services/${service.slug}` },
    // A page's openGraph replaces the layout's, picture included, so repeat the shared parts here.
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: "en_US",
      title: `${service.metaTitle} | ${site.name}`,
      description: service.metaDescription,
      images: [{ url: "/opengraph-image.jpg", width: 1200, height: 630, alt: `${site.name}: One Contact, Every Trade` }],
    },
  };
}

/** Shared body for every /services/<slug> page. */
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
          <nav aria-label="Breadcrumb" className="mb-6 text-[15px] text-fg-muted">
            <ol className="flex items-center gap-2">
              <li>
                <Link href="/" className="hover:text-fg">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/#services" className="hover:text-fg">
                  Services
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-fg">
                {service.name}
              </li>
            </ol>
          </nav>
        }
      />

      <section aria-labelledby="included-title" className="py-20 lg:py-28">
        <div className="container-page">
          <SectionHeading
            id="included-title"
            title="What’s Included"
            intro={`Every ${service.lower} job includes ${service.furnitureMovingQuoted ? "" : "furniture moving, "}floor and surface protection, daily cleanup and a final walkthrough.`}
          />
          <ul className="mt-12 grid border-t border-fg sm:grid-cols-2 sm:gap-x-8 lg:mt-16 lg:grid-cols-3">
            {service.includes.map((item) => (
              <li key={item.title} className="border-b border-line py-8">
                <h3 className="headline text-2xl">{item.title}</h3>
                <p className="mt-3 max-w-md text-base leading-relaxed text-fg-soft">{item.body}</p>
              </li>
            ))}
          </ul>
          {service.includesNote && <p className="mt-8 max-w-3xl text-lg leading-relaxed font-semibold">{service.includesNote}</p>}
        </div>
      </section>

      <BeforeAfter projects={related} />

      <Process />

      <Faq items={[...service.faqs, ...generalFaqs.slice(0, 3)]} title={`${service.name} Questions`} />

      <section aria-labelledby="other-title" className="tone-dark bg-ink pt-20 lg:pt-28">
        <div className="container-page">
          <SectionHeading
            id="other-title"
            title="Other Services"
            intro="Bundled projects finish faster, with one schedule and one point of contact sequencing the work."
          />
          <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:mt-16">
            {others.map((s) => (
              <li key={s.slug}>
                <ServiceTile service={s} sizes="(min-width: 1360px) 634px, (min-width: 640px) 48vw, 100vw" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <EstimateSection source={`service-${service.slug}-footer`} defaultServices={[service.slug]} />
    </>
  );
}
