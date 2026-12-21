import { describeChannel, parseAttribution, type Attribution } from "./attribution";

export const serviceOptions = [
  { value: "drywall", label: "Drywall" },
  { value: "painting", label: "Painting" },
  { value: "flooring", label: "Flooring" },
  { value: "electrical", label: "Electrical" },
  { value: "hvac", label: "HVAC" },
] as const;

export const timelineOptions = [
  "As soon as possible",
  "Within a month",
  "1–3 months",
  "Just planning / pricing",
] as const;

/** "How did you hear about us?" Self-reported, so it also catches word of mouth that UTMs can't. */
export const heardAboutOptions = [
  "Google search",
  "Google Maps",
  "Instagram",
  "Facebook",
  "Nextdoor",
  "Friend, family or neighbor",
  "Saw our truck or a yard sign",
  "Worked with you before",
  "Other",
] as const;

export type LeadField = "services" | "name" | "phone" | "zip" | "email" | "timeline" | "heardAbout" | "details";

export type LeadState = {
  status: "idle" | "error" | "success";
  message?: string;
  errors?: Partial<Record<LeadField, string>>;
  /** Echoed back so fields keep their values after a failed submit. */
  values?: Partial<Record<Exclude<LeadField, "services">, string>>;
  firstName?: string;
};

export const initialLeadState: LeadState = { status: "idle" };

export type Lead = {
  services: string[];
  name: string;
  phone: string;
  zip: string;
  email?: string;
  timeline?: string;
  details?: string;
  heardAbout?: string;
  /** Which form on the site, e.g. "home-hero". */
  source?: string;
  /** Readable summary of the attribution, e.g. "Google Ads". */
  channel: string;
  /** UTM parameters, ad click IDs, landing page and referrer, as captured in the browser. */
  attribution?: Attribution;
};

const str = (v: FormDataEntryValue | null) => (typeof v === "string" ? v.trim() : "");

export function parseLead(formData: FormData):
  | { ok: true; lead: Lead }
  | { ok: false; errors: LeadState["errors"]; values: LeadState["values"] } {
  const allowed = new Set<string>(serviceOptions.map((o) => o.value));
  const services = formData.getAll("services").map(String).filter((s) => allowed.has(s));
  const values = {
    name: str(formData.get("name")).slice(0, 120),
    phone: str(formData.get("phone")).slice(0, 40),
    zip: str(formData.get("zip")).slice(0, 10),
    email: str(formData.get("email")).slice(0, 200),
    timeline: str(formData.get("timeline")).slice(0, 60),
    details: str(formData.get("details")).slice(0, 2000),
    heardAbout: str(formData.get("heardAbout")).slice(0, 60),
  };

  const errors: NonNullable<LeadState["errors"]> = {};
  const digits = values.phone.replace(/\D/g, "");

  // Service chips are optional on purpose: a lead without one is still a lead.
  if (values.name.length < 2) errors.name = "Please enter your name.";
  if (!(digits.length === 10 || (digits.length === 11 && digits.startsWith("1"))))
    errors.phone = "Enter a 10-digit phone number.";
  if (!/^\d{5}$/.test(values.zip)) errors.zip = "Enter a 5-digit ZIP code.";
  if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email))
    errors.email = "That email doesn't look right.";

  if (Object.keys(errors).length > 0) return { ok: false, errors, values };

  const attribution = parseAttribution(formData);

  return {
    ok: true,
    lead: {
      services,
      name: values.name,
      phone: digits.slice(-10),
      zip: values.zip,
      email: values.email || undefined,
      timeline: values.timeline || undefined,
      details: values.details || undefined,
      heardAbout: (heardAboutOptions as readonly string[]).includes(values.heardAbout) ? values.heardAbout : undefined,
      source: str(formData.get("source")).slice(0, 200) || undefined,
      channel: describeChannel(attribution),
      attribution,
    },
  };
}
