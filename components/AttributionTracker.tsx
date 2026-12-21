"use client";

import { useEffect, useState } from "react";
import { ATTRIBUTION_FIELDS, captureAttribution, type Attribution } from "@/lib/attribution";

/** Saves ad/UTM parameters on the landing page, whichever page that is. Renders nothing. */
export function AttributionTracker() {
  useEffect(() => {
    captureAttribution();
  }, []);
  return null;
}

/** Hidden inputs that send the saved attribution with a form. Empty during SSR, filled after mount. */
export function AttributionFields() {
  const [attribution, setAttribution] = useState<Attribution>({});
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- browser-only storage, read once after hydration
    setAttribution(captureAttribution());
  }, []);
  return ATTRIBUTION_FIELDS.map((key) =>
    attribution[key] ? <input key={key} type="hidden" name={key} value={attribution[key]} /> : null,
  );
}
