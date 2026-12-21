import Link from "next/link";
import type { ReactNode } from "react";
import { Logo } from "@/components/Logo";
import { services } from "@/lib/services";
import { site, towns } from "@/lib/site";

const credentials = [
  ["License", site.license],
  ["Insurance", "Fully licensed & insured"],
  ["Quotes", "Written, fixed-price"],
  ["Warranty", site.warranty.replace(" workmanship warranty", " workmanship")],
] as const;

/** Near-black footer, like the dark variant on the brand sheet: off-white lockup, yellow kept to the logo. */
export function Footer() {
  return (
    <footer className="bg-ink pb-24 text-paper/70 md:pb-0">
      <div className="container-page grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-12 lg:gap-8 lg:py-24">
        <div className="lg:col-span-5">
          <Logo tone="dark" className="h-9 lg:h-10" />
          <p className="mt-8 max-w-sm text-[15px] leading-relaxed">
            Drywall, painting, flooring, electrical and HVAC for homes across {site.county}. One crew, one written quote, one team
            accountable for the finish.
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
            <a href={site.phone.href} className="headline text-xl text-paper transition-colors hover:text-paper/70">
              {site.phone.display}
            </a>
          </li>
          <li>
            <a href={`mailto:${site.email}`} className="transition-colors hover:text-paper">
              {site.email}
            </a>
          </li>
          {site.hours.map((h) => (
            <li key={h.days} className="flex gap-4">
              <span className="w-20 shrink-0">{h.days}</span>
              <span className="text-paper">{h.time}</span>
            </li>
          ))}
          <li className="pt-2 text-sm leading-relaxed">
            Serving {towns.slice(0, 8).join(", ")} and all of {site.county}.
          </li>
        </FooterCol>
      </div>

      <div className="container-page">
        <dl className="grid grid-cols-2 border-t border-paper/15 lg:grid-cols-4">
          {credentials.map(([k, v]) => (
            <div
              key={k}
              className="py-6 max-lg:odd:pr-6 lg:border-l lg:border-paper/15 lg:px-8 lg:py-8 lg:first:border-l-0 lg:first:pl-0"
            >
              <dt className="label-caps text-paper/50">{k}</dt>
              <dd className="mt-3 text-[15px] font-semibold text-paper">{v}</dd>
            </div>
          ))}
        </dl>

        <div className="flex flex-col gap-3 border-t border-paper/15 py-6 text-[13px] md:flex-row md:items-center md:justify-between">
          <p>
            © {site.legalName} · {site.city}, {site.region}
          </p>
          <p className="flex flex-wrap gap-x-6 gap-y-1">
            {site.certifications.map((c) => (
              <span key={c}>{c}</span>
            ))}
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, className = "", children }: { title: string; className?: string; children: ReactNode }) {
  return (
    <div className={className}>
      <h2 className="label-caps text-paper">{title}</h2>
      <ul className="mt-6 space-y-3 text-[15px]">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <li>
      <Link href={href} className="transition-colors hover:text-paper">
        {children}
      </Link>
    </li>
  );
}
