import type { Metadata } from "next";
import { textLink } from "@/components/ui/Cta";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `What ${site.name} collects when you request an estimate, how it is used and how to have it deleted. We never sell your details.`,
  alternates: { canonical: "/privacy" },
};

/*
 * Keep this page true to what the site does: the form (components/forms/EstimateForm.tsx), its delivery
 * (app/actions.ts) and the saved visit details (lib/attribution.ts). Update it if analytics or ad tags are added.
 */
const sections = [
  {
    title: "What We Collect",
    body: [
      "When you send an estimate form, we receive what you type or select: your name, phone number and ZIP code, plus your email, timeline, project notes and how you heard about us if you choose to share them.",
      "The form also tells us which page you used and how you reached the site, such as a search engine, an ad or a link. To do that, the site saves the link or ad that brought you here in your browser. It stops being used after 90 days, and you can remove it any time by clearing your browser’s site data.",
    ],
  },
  {
    title: "How We Use It",
    body: [
      "We use your details to call you back, schedule your visit, prepare your quote and do the work. Knowing how you found us helps us decide where to advertise.",
    ],
  },
  {
    title: "Who Sees It",
    body: [
      "We never sell your details. Form requests are delivered to a private team channel on Discord, a messaging service that stores them for us, and our email is hosted by Google. We share details with someone working on your project only when they need them to do the job, or when the law requires it.",
    ],
  },
] as const;

export default function PrivacyPage() {
  return (
    <>
      <section className="tone-dark bg-ink pt-12 pb-16 lg:pt-16 lg:pb-20">
        <div className="container-page">
          <h1 className="headline headline-page">Privacy Policy</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-fg-soft sm:text-xl">
            We ask for only what we need to call you back and quote your project, and we never sell your details.
          </p>
        </div>
      </section>

      <div className="container-page py-16 lg:py-24">
        <div className="border-t border-fg">
          {sections.map((s) => (
            <Row key={s.title} title={s.title}>
              {s.body.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </Row>
          ))}
          <Row title="Your Choices">
            <p>
              To see, correct or delete what we have about you, email{" "}
              <a href={`mailto:${site.email}`} className={textLink}>
                {site.email}
              </a>{" "}
              or call{" "}
              <a href={site.phone.href} className={`whitespace-nowrap ${textLink}`}>
                {site.phone.display}
              </a>
              .
            </p>
          </Row>
        </div>
        <p className="mt-8 text-[15px] text-fg-muted">
          Last updated December 26, 2026. {site.name} is a trade name of {site.legalName}.
        </p>
      </div>
    </>
  );
}

function Row({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-4 border-b border-line py-8 lg:grid-cols-12 lg:gap-8 lg:py-10">
      <h2 className="headline text-[28px] lg:col-span-4">{title}</h2>
      <div className="max-w-2xl space-y-4 text-lg leading-relaxed text-fg-soft lg:col-span-7 lg:col-start-6">{children}</div>
    </section>
  );
}
