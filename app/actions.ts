"use server";

import { parseLead, serviceOptions, type Lead, type LeadState } from "@/lib/lead";
import { site } from "@/lib/site";

/**
 * Receives estimate requests from every form on the site and posts them to a Discord channel.
 *
 * The channel's webhook link is read from DISCORD_WEBHOOK_URL. It stays on the server because
 * anyone who has the link can post to the channel.
 */
export async function submitEstimate(_prev: LeadState, formData: FormData): Promise<LeadState> {
  // Spam trap: a hidden checkbox. Only bots tick it, and autofill never touches checkboxes.
  if (formData.get("botcheck")) return { status: "success", firstName: "there" };

  const parsed = parseLead(formData);
  if (!parsed.ok) {
    return {
      status: "error",
      message: "Please check the highlighted fields.",
      errors: parsed.errors,
      values: parsed.values,
    };
  }

  const { lead } = parsed;

  try {
    const webhook = process.env.DISCORD_WEBHOOK_URL;
    if (!webhook) throw new Error("DISCORD_WEBHOOK_URL is not set");

    // wait=true makes Discord confirm the message was posted, so a failure is never shown as sent.
    const url = new URL(webhook);
    url.searchParams.set("wait", "true");
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(toDiscord(lead)),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) throw new Error(`Discord responded ${res.status}`);
  } catch (error) {
    // The lead is logged too, so a request that never reached Discord can still be recovered.
    console.error("[lead] Delivery failed:", error instanceof Error ? error.message : error, lead);
    return {
      status: "error",
      message: `Sorry, your request didn't go through. Please call us at ${site.phone.display}.`,
      values: {
        name: lead.name,
        phone: lead.phone,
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

/** The Discord message: every question on the form, answered or not, then where the lead came from. */
function toDiscord(lead: Lead) {
  const labels = new Map<string, string>(serviceOptions.map((o) => [o.value, o.label]));
  const field = (name: string, value: string | undefined, inline = true) => ({
    name,
    value: value ? plain(value).slice(0, 1024) : "Not provided", // 1024 is Discord's limit per field
    inline,
  });

  return {
    username: `${site.name} website`,
    content: "**New website lead**",
    // Typing @everyone into the form must not ping the channel.
    allowed_mentions: { parse: [] },
    embeds: [
      {
        title: plain(lead.name),
        color: 0xf5bc00,
        description: `**Project details**\n${lead.details ? plain(lead.details) : "Not provided"}`,
        fields: [
          field("Phone", lead.phone.replace(/(\d{3})(\d{3})(\d{4})/, "($1) $2-$3")),
          field("ZIP code", lead.zip),
          field("Email", lead.email),
          field("Services", lead.services.map((s) => labels.get(s) ?? s).join(", ")),
          field("Timeline", lead.timeline),
          field("How they heard about us", lead.heardAbout),
          field("Form used", lead.source),
          field("Came from", lead.channel),
          ...(lead.attribution
            ? [
                field(
                  "Visit details",
                  Object.entries(lead.attribution)
                    .map(([k, v]) => `${k}: ${v}`)
                    .join("\n"),
                  false,
                ),
              ]
            : []),
        ],
        timestamp: new Date().toISOString(),
      },
    ],
  };
}

/** Escapes Discord formatting so messages show exactly what the visitor typed. */
function plain(text: string) {
  return text.replace(/[\\*_~`|>[\]]/g, "\\$&");
}
