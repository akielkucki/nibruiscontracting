import Link from "next/link";
import type { ReactNode } from "react";
import { Logo } from "@/components/Logo";
import { services } from "@/lib/services";
import { site, towns } from "@/lib/site";

const credentials = [
  ["Registration", site.license],
  ["Insurance", "PA registered & insured"],
  ["Quotes", "Written, fixed-price"],
  ["Warranty", site.warranty.replace(" workmanship warranty", " workmanship")],
] as const;

/** Near-black footer that continues the estimate band above it. */
export function Footer() {
  return (
    <footer className="tone-dark border-t border-line bg-ink pb-24 text-fg-soft md:pb-0">
      <div className="container-page grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-12 lg:gap-8 lg:py-20">
        <div className="text-fg lg:col-span-5">
          <Logo className="h-9 lg:h-10" />
          <p className="mt-8 max-w-sm text-base leading-relaxed text-fg-soft">
            Drywall, painting, flooring, electrical and HVAC for homes across {site.county}. One point of contact, one
            written quote, and our team accountable for the finish.
          </p>
        </div>

        <FooterCol title="Services" className="lg:col-span-2 lg:col-start-7">
          {services.map((s) => (
            <FooterLink key={s.slug} href={`/services/${s.slug}`}>
              {s.name}
            </FooterLink>
          ))}
          <FooterLink href="/#projects">Before &amp; after</FooterLink>
          <FooterLink href="/estimate">Request an estimate</FooterLink>
        </FooterCol>

        <FooterCol title="Contact" className="lg:col-span-4 lg:col-start-9">
          <li>
            <a href={site.phone.href} className="headline text-2xl text-fg transition-colors hover:text-fg-soft">
              {site.phone.display}
            </a>
          </li>
          <li>
            <a href={`mailto:${site.email}`} className="transition-colors hover:text-fg">
              {site.email}
            </a>
          </li>
          {site.hours.map((h) => (
            <li key={h.days} className="flex gap-4">
              <span className="w-20 shrink-0">{h.days}</span>
              <span className="text-fg">{h.time}</span>
            </li>
          ))}
          <li className="pt-2 text-[15px] leading-relaxed">
            Serving {towns.join(", ")} and nearby {site.county}.
          </li>
        </FooterCol>
      </div>

      <div className="container-page">
        <dl className="grid grid-cols-2 gap-x-6 border-t border-line py-4 lg:grid-cols-4 lg:py-6">
          {credentials.map(([k, v]) => (
            <div key={k} className="py-4">
              <dt className="text-[15px] text-fg-muted">{k}</dt>
              <dd className="mt-1 text-base font-semibold text-fg">{v}</dd>
            </div>
          ))}
        </dl>

        <div className="flex flex-col gap-3 border-t border-line py-6 text-sm md:flex-row md:items-center md:justify-between md:gap-8">
          <p>
            © {site.name} · Serving {site.serviceArea}
          </p>
          <p className="flex flex-wrap gap-x-6 gap-y-2">
            <span>
              {site.name} is a trade name of {site.legalName}
            </span>
            <Link href="/privacy" className="text-fg underline underline-offset-4 transition-colors hover:text-fg-soft">
              Privacy Policy
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, className = "", children }: { title: string; className?: string; children: ReactNode }) {
  return (
    <div className={className}>
      <h2 className="text-base font-semibold text-fg">{title}</h2>
      <ul className="mt-5 space-y-3 text-base">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <li>
      <Link href={href} className="transition-colors hover:text-fg">
        {children}
      </Link>
    </li>
  );
}
