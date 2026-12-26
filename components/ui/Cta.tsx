import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/lib/site";
import { Icon } from "./Icon";

/** Every button on the site is a pill in one of three styles: yellow (primary), solid (header) or outlined (call). */
const base =
  "group inline-flex items-center justify-center gap-2.5 rounded-full font-semibold whitespace-nowrap transition-colors duration-200 ease-out";

const sizes = {
  md: "h-12 px-6 text-base",
  lg: "h-14 px-8 text-[17px]",
} as const;

/** The one primary action. Yellow buttons are only ever this. */
export function EstimateButton({
  href = "/estimate",
  size = "lg",
  children = "Request an Estimate",
  className = "",
}: {
  href?: string;
  size?: keyof typeof sizes;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <Link href={href} className={`${base} ${sizes[size]} bg-signal text-ink hover:bg-signal-deep ${className}`}>
      {children}
      <Icon name="arrow" className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
    </Link>
  );
}

/** Estimate link for the header: white, so yellow stays with the page's own primary action. */
export function HeaderEstimateButton({ className = "" }: { className?: string }) {
  return (
    <Link href="/estimate" className={`${base} ${sizes.md} bg-white text-ink hover:bg-paper-deep ${className}`}>
      Request an Estimate
    </Link>
  );
}

/** Secondary action: tap-to-call, outlined. */
export function CallButton({
  size = "lg",
  label,
  className = "",
}: {
  size?: keyof typeof sizes;
  label?: string;
  className?: string;
}) {
  return (
    <a
      href={site.phone.href}
      className={`${base} ${sizes[size]} border border-line-strong text-fg hover:border-fg hover:bg-fg hover:text-on-fg ${className}`}
    >
      <Icon name="phone" className="size-4" />
      {label ?? `Call ${site.phone.display}`}
    </a>
  );
}

/** Underline shared by every text link. */
export const textLink =
  "font-semibold text-fg underline decoration-signal decoration-2 underline-offset-[6px] transition-colors hover:decoration-fg";

/** Plain text link with an arrow, for secondary navigation inside sections. */
export function ArrowLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link href={href} className={`group inline-flex items-center gap-2 ${textLink} ${className}`}>
      {children}
      <Icon name="arrow" className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
    </Link>
  );
}
