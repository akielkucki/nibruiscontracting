/**
 * Lead attribution: where a visitor came from before they filled in the form.
 *
 * Ad and social links land with tracking parameters, e.g.
 *   Google Ads:  ?gclid=…  (auto-tagging) and/or ?utm_source=google&utm_medium=cpc&utm_campaign=…
 *   Instagram:   ?utm_source=instagram&utm_medium=paid_social&utm_campaign=…  (Meta ads also add ?fbclid=…)
 *   IG bio link: ?utm_source=instagram&utm_medium=social&utm_campaign=bio
 * Visitors usually browse a page or two before requesting an estimate, so the values are
 * saved in localStorage on landing and sent as hidden fields with every form.
 *
 * Rules: a new visit with tracking parameters replaces what's stored (last paid/social click wins);
 * otherwise the stored values are kept for 90 days. With no parameters at all, an outside
 * referrer (e.g. google.com from organic search) is stored instead.
 */

export const TRACKING_PARAMS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "gclid",
  "gbraid",
  "wbraid",
  "fbclid",
] as const;

export const CONTEXT_FIELDS = ["landing_page", "referrer", "first_seen"] as const;

export const ATTRIBUTION_FIELDS = [...TRACKING_PARAMS, ...CONTEXT_FIELDS] as const;

export type AttributionField = (typeof ATTRIBUTION_FIELDS)[number];
export type Attribution = Partial<Record<AttributionField, string>>;

const STORAGE_KEY = "nibruis:attribution";
const MAX_AGE_MS = 90 * 24 * 60 * 60 * 1000;

/** Browser only. Reads the current URL, updates storage, and returns what to attach to a lead. */
export function captureAttribution(): Attribution {
  const params = new URLSearchParams(window.location.search);
  const fromUrl: Attribution = {};
  for (const key of TRACKING_PARAMS) {
    const v = params.get(key)?.trim();
    if (v) fromUrl[key] = v.slice(0, 300);
  }

  const context = {
    landing_page: (window.location.pathname + window.location.search).slice(0, 500),
    referrer: externalReferrer(),
    first_seen: new Date().toISOString(),
  };

  if (Object.keys(fromUrl).length > 0) {
    const fresh = clean({ ...fromUrl, ...context });
    save(fresh);
    return fresh;
  }

  const stored = load();
  if (stored) return stored;

  if (context.referrer) {
    const referral = clean(context);
    save(referral);
    return referral;
  }
  return {};
}

function externalReferrer() {
  const ref = document.referrer;
  if (!ref) return undefined;
  try {
    return new URL(ref).host === window.location.host ? undefined : ref.slice(0, 500);
  } catch {
    return undefined;
  }
}

function clean(a: Attribution): Attribution {
  return Object.fromEntries(Object.entries(a).filter(([, v]) => v)) as Attribution;
}

function save(a: Attribution) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(a));
  } catch {
    // Storage blocked (private mode, strict settings): the current page's URL is still used.
  }
}

function load(): Attribution | undefined {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return undefined;
    const a = JSON.parse(raw) as Attribution;
    const seen = a.first_seen ? Date.parse(a.first_seen) : NaN;
    if (!(Date.now() - seen < MAX_AGE_MS)) {
      localStorage.removeItem(STORAGE_KEY);
      return undefined;
    }
    return a;
  } catch {
    return undefined;
  }
}

/** Server side: reads the hidden attribution fields from a submitted form. */
export function parseAttribution(formData: FormData): Attribution | undefined {
  const out: Attribution = {};
  for (const key of ATTRIBUTION_FIELDS) {
    const v = formData.get(key);
    if (typeof v === "string" && v.trim()) out[key] = v.trim().slice(0, 500);
  }
  return Object.keys(out).length > 0 ? out : undefined;
}

/** A one-line, human-readable channel for the lead notification, e.g. "Google Ads" or "Instagram (organic)". */
export function describeChannel(a: Attribution | undefined): string {
  if (!a) return "Direct / unknown";
  const source = a.utm_source?.toLowerCase() ?? "";
  const medium = a.utm_medium?.toLowerCase() ?? "";
  const paid = /cpc|ppc|paid|ads?$|display|cpm/.test(medium);

  if (a.gclid || a.gbraid || a.wbraid) return "Google Ads";
  if (source.includes("google")) return paid ? "Google Ads" : `Google (${medium || "tagged link"})`;
  if (source === "ig" || source.includes("instagram")) return paid ? "Instagram Ads" : "Instagram (organic)";
  if (source === "fb" || source.includes("facebook")) return paid ? "Facebook Ads" : "Facebook (organic)";
  if (a.fbclid) return "Facebook / Instagram";
  if (source) return [a.utm_source, a.utm_medium].filter(Boolean).join(" / ");

  if (a.referrer) {
    let host = "";
    try {
      host = new URL(a.referrer).hostname.replace(/^www\./, "");
    } catch {
      return "Referral";
    }
    if (/(^|\.)google\./.test(host)) return "Google (organic search)";
    if (/(^|\.)bing\.com$/.test(host)) return "Bing (organic search)";
    if (/(^|\.)instagram\.com$/.test(host)) return "Instagram (organic)";
    if (/(^|\.)facebook\.com$/.test(host)) return "Facebook (organic)";
    return `Referral: ${host}`;
  }
  return "Direct / unknown";
}
