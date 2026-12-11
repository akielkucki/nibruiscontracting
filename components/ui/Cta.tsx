import Link from "next/link";
import type { ReactNode } from "react";
import { site } from "@/lib/site";
import { Icon } from "./Icon";

const base =
  "group inline-flex items-center justify-center gap-2.5 font-semibold whitespace-nowrap transition-colors duration-200 ease-out";

const sizes = {
  md: "h-11 px-5 text-[15px]",
  lg: "h-14 px-7 text-base",
} as const;

/**
 * The one primary action. Construction yellow is reserved for this button
 * (and the occasional thin rule), so it should appear once per view.
 */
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

/**
 * Estimate link for the header, never yellow so yellow stays with the main CTA:
 * solid near-black on the off-white bar, outlined off-white over the home hero footage.
 */
export function HeaderEstimateButton({
  tone = "solid",
  className = "",
}: {
  tone?: "solid" | "overlay";
  className?: string;
}) {
  const tones = {
    solid: "border border-ink bg-ink text-paper hover:bg-ink-soft",
    overlay: "border border-paper/50 text-paper hover:border-paper hover:bg-paper hover:text-ink",
  };
  return (
    <Link href="/estimate" className={`${base} ${sizes.md} ${tones[tone]} ${className}`}>
      Request an Estimate
    </Link>
  );
}

/** Secondary action: tap-to-call, outlined. */
export function CallButton({
  size = "lg",
  tone = "light",
  label,
  className = "",
}: {
  size?: keyof typeof sizes;
  tone?: "light" | "dark";
  label?: string;
  className?: string;
}) {
  const tones = {
    light: "border border-ink text-ink hover:bg-ink hover:text-paper",
    dark: "border border-paper/40 text-paper hover:border-paper",
  };
  return (
    <a href={site.phone.href} className={`${base} ${sizes[size]} ${tones[tone]} ${className}`}>
      <Icon name="phone" className="size-4" />
      {label ?? `Call ${site.phone.display}`}
    </a>
  );
}

/** Plain text link with an arrow, for secondary navigation inside sections. */
export function ArrowLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center gap-2 font-semibold text-ink underline decoration-rule decoration-1 underline-offset-[6px] transition-colors hover:decoration-ink ${className}`}
    >
      {children}
      <Icon name="arrow" className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
    </Link>
  );
}
