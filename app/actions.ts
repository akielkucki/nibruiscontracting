"use server";

import { parseLead, type LeadState } from "@/lib/lead";
import { site } from "@/lib/site";

/**
 * Receives estimate requests from every form on the site.
 *
 * Delivery: set LEAD_WEBHOOK_URL (Zapier, Make, n8n, your CRM, or an email service's
 * inbound endpoint) and each lead is POSTed there as JSON. Without it, leads are
 * logged to the server console so the funnel can be tested locally.
 */
export async function submitEstimate(_prev: LeadState, formData: FormData): Promise<LeadState> {
  // Honeypot: real visitors never see or fill this field.
  if (typeof formData.get("company") === "string" && formData.get("company") !== "") {
    return { status: "success", firstName: "there" };
  }

  const parsed = parseLead(formData);
  if (!parsed.ok) {
    return {
      status: "error",
      message: "Please check the highlighted fields.",
      errors: parsed.errors,
      values: parsed.values,
    };
  }

  const lead = { ...parsed.lead, receivedAt: new Date().toISOString() };
  const webhook = process.env.LEAD_WEBHOOK_URL;

  try {
    if (webhook) {
      const res = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(lead),
      });
      if (!res.ok) throw new Error(`Lead webhook responded ${res.status}`);
    } else {
      console.info("[lead] New estimate request (set LEAD_WEBHOOK_URL to deliver):", lead);
    }
  } catch (error) {
    console.error("[lead] Delivery failed", error);
    return {
      status: "error",
      message: `Sorry, something went wrong sending your request. Please call us at ${site.phone.display}.`,
      values: {
        name: lead.name,
        phone: formData.get("phone")?.toString(),
        zip: lead.zip,
        email: lead.email,
        timeline: lead.timeline,
        heardAbout: lead.heardAbout,
        details: lead.details,
      },
    };
  }

  return { status: "success", firstName: lead.name.split(/\s+/)[0] };
}
