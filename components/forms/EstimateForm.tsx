"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useActionState, useId, useState, type InputHTMLAttributes, type ReactNode } from "react";
import { submitEstimate } from "@/app/actions";
import { AttributionFields } from "@/components/AttributionTracker";
import { Icon } from "@/components/ui/Icon";
import { StepNumber } from "@/components/ui/StepNumber";
import { heardAboutOptions, initialLeadState, serviceOptions, timelineOptions, type LeadState } from "@/lib/lead";
import { site } from "@/lib/site";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * The estimate form used everywhere on the site.
 * - compact: service, name, phone, ZIP + "how did you hear about us" (optional), for heroes
 * - full: adds email, timeline and project notes (all optional), for /estimate and CTA bands
 * Every form also sends the visitor's saved UTM / ad-click attribution as hidden fields.
 * Research: ≤5 required fields, action-specific button copy, trust next to submit.
 * Visual: sits in a white rounded card; the yellow submit is the page's primary action.
 */
export function EstimateForm({
  variant = "compact",
  defaultServices = [],
  source,
  title,
  subtitle,
}: {
  variant?: "compact" | "full";
  defaultServices?: string[];
  source: string;
  title?: ReactNode;
  subtitle?: ReactNode;
}) {
  const [state, formAction, pending] = useActionState(submitEstimate, initialLeadState);
  const [selected, setSelected] = useState<string[]>(defaultServices);
  const id = useId();
  const full = variant === "full";

  const toggle = (value: string) =>
    setSelected((cur) => (cur.includes(value) ? cur.filter((v) => v !== value) : [...cur, value]));

  return (
    <AnimatePresence mode="wait" initial={false}>
      {state.status === "success" ? (
        <Success key="success" state={state} />
      ) : (
        <motion.form
          key="form"
          action={formAction}
          noValidate={false}
          className="relative"
          exit={{ opacity: 0, y: -12, transition: { duration: 0.25 } }}
          aria-describedby={state.message ? `${id}-status` : undefined}
        >
          {(title || subtitle) && (
            <div className="mb-5">
              {title && <h2 className="headline text-[26px] sm:text-[28px]">{title}</h2>}
              {subtitle && <p className="mt-2 text-[15px] leading-relaxed text-fg-muted">{subtitle}</p>}
            </div>
          )}

          <input type="hidden" name="source" value={source} />
          <AttributionFields />
          {/* Spam trap. A checkbox, because browsers and password managers only autofill text fields. */}
          <input type="checkbox" name="botcheck" value="1" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

          <fieldset>
            <legend className="mb-2.5 text-sm font-semibold text-ink">
              What do you need help with?
            </legend>
            {/* Toggle buttons + hidden inputs: React 19 resets a form after every action,
                which would silently uncheck real checkboxes while the chips still look selected. */}
            {selected.map((v) => (
              <input key={v} type="hidden" name="services" value={v} />
            ))}
            <div className="flex flex-wrap gap-2">
              {serviceOptions.map((opt) => {
                const on = selected.includes(opt.value);
                return (
                  <motion.button
                    key={opt.value}
                    type="button"
                    aria-pressed={on}
                    onClick={() => toggle(opt.value)}
                    whileTap={{ scale: 0.96 }}
                    className={`relative inline-flex h-11 cursor-pointer items-center gap-2 rounded-full border px-4 text-[15px] font-medium transition-colors duration-200 select-none ${
                      on
                        ? "border-ink bg-ink text-white"
                        : "border-line-strong bg-white text-ink hover:border-ink"
                    }`}
                  >
                    <AnimatePresence initial={false}>
                      {on && (
                        <motion.span
                          initial={{ width: 0, opacity: 0 }}
                          animate={{ width: 16, opacity: 1 }}
                          exit={{ width: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: EASE }}
                          className="-mr-0.5 inline-flex overflow-hidden text-signal"
                        >
                          <Icon name="check" className="size-4 shrink-0" strokeWidth={3} />
                        </motion.span>
                      )}
                    </AnimatePresence>
                    {opt.label}
                  </motion.button>
                );
              })}
            </div>
            <FieldError msg={state.errors?.services} />
          </fieldset>

          <div className={`mt-5 grid gap-3.5 ${full ? "sm:grid-cols-2" : ""}`}>
            <Field
              label="Full name"
              name="name"
              autoComplete="name"
              placeholder="Jane Smith"
              required
              defaultValue={state.values?.name}
              error={state.errors?.name}
              className={full ? "sm:col-span-2" : ""}
            />
            <div className={`grid grid-cols-[1.4fr_1fr] gap-3.5 ${full ? "sm:col-span-2" : ""}`}>
              <Field
                label="Phone"
                name="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel-national"
                placeholder="(215) 555-0123"
                required
                defaultValue={state.values?.phone}
                error={state.errors?.phone}
              />
              <Field
                label="ZIP code"
                name="zip"
                inputMode="numeric"
                autoComplete="postal-code"
                placeholder="19020"
                pattern="\d{5}"
                maxLength={5}
                required
                defaultValue={state.values?.zip}
                error={state.errors?.zip}
              />
            </div>

            {full && (
              <>
                <Field
                  label="Email"
                  optional
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="For your written quote"
                  defaultValue={state.values?.email}
                  error={state.errors?.email}
                />
                <Select
                  label="Timeline"
                  name="timeline"
                  options={timelineOptions}
                  defaultValue={state.values?.timeline}
                />
                <div className="sm:col-span-2">
                  <label htmlFor={`${id}-details`} className="mb-1.5 block text-sm font-semibold text-ink">
                    Tell us about the project <span className="font-normal text-fg-muted">(optional)</span>
                  </label>
                  <textarea
                    id={`${id}-details`}
                    name="details"
                    rows={3}
                    defaultValue={state.values?.details}
                    placeholder="e.g. Replace a water-damaged ceiling and repaint the room"
                    className="w-full resize-y rounded-xl border border-line-strong bg-white px-4 py-3 text-base text-ink transition-colors outline-none placeholder:text-fg-muted/70 hover:border-ink focus:border-ink focus:ring-1 focus:ring-ink"
                  />
                </div>
              </>
            )}

            <Select
              label="How did you hear about us?"
              name="heardAbout"
              options={heardAboutOptions}
              defaultValue={state.values?.heardAbout}
              className={full ? "sm:col-span-2" : ""}
            />
          </div>

          <AnimatePresence>
            {state.status === "error" && state.message && (
              <motion.p
                id={`${id}-status`}
                role="alert"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-4 overflow-hidden rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-800"
              >
                {state.message}
              </motion.p>
            )}
          </AnimatePresence>

          <motion.button
            type="submit"
            disabled={pending}
            whileTap={{ scale: 0.98 }}
            className="group mt-6 inline-flex h-14 w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-signal px-6 text-[17px] font-semibold text-ink transition-colors hover:bg-signal-deep disabled:cursor-wait disabled:opacity-80"
          >
            {pending ? (
              <>
                <motion.span
                  className="size-4 rounded-full border-2 border-current/30 border-t-current"
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 0.8, ease: "linear" }}
                  aria-hidden="true"
                />
                Sending…
              </>
            ) : (
              <>
                Request an Estimate
                <Icon name="arrow" className="size-4 transition-transform group-hover:translate-x-0.5" />
              </>
            )}
          </motion.button>

          <p className="mt-4 text-center text-[13px] leading-relaxed text-fg-muted">
            Free and no obligation · Call-back {site.responseTime} · We never sell your details ·{" "}
            <Link href="/privacy" className="underline underline-offset-2 hover:text-ink">
              Privacy
            </Link>
          </p>
        </motion.form>
      )}
    </AnimatePresence>
  );
}

function Field({
  label,
  name,
  error,
  optional,
  className = "",
  ...input
}: {
  label: string;
  name: string;
  error?: string;
  optional?: boolean;
  className?: string;
} & InputHTMLAttributes<HTMLInputElement>) {
  const id = useId();
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-ink">
        {label} {optional && <span className="font-normal text-fg-muted">(optional)</span>}
      </label>
      <input
        id={id}
        name={name}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${id}-err` : undefined}
        className={`h-12 w-full rounded-xl border bg-white px-4 text-base text-ink transition-colors outline-none placeholder:text-fg-muted/70 focus:ring-1 ${
          error
            ? "border-red-700 focus:border-red-700 focus:ring-red-700"
            : "border-line-strong hover:border-ink focus:border-ink focus:ring-ink"
        }`}
        {...input}
      />
      <FieldError id={`${id}-err`} msg={error} />
    </div>
  );
}

function Select({
  label,
  name,
  options,
  defaultValue,
  className = "",
}: {
  label: string;
  name: string;
  options: readonly string[];
  defaultValue?: string;
  className?: string;
}) {
  const id = useId();
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-ink">
        {label} <span className="font-normal text-fg-muted">(optional)</span>
      </label>
      <div className="relative">
        <select
          // React resets the form after each submit and only marks a select's default on mount,
          // so remount it to keep the visitor's choice when a submit fails.
          key={defaultValue}
          id={id}
          name={name}
          defaultValue={defaultValue ?? ""}
          className="h-12 w-full appearance-none rounded-xl border border-line-strong bg-white px-4 pr-10 text-base text-ink transition-colors outline-none hover:border-ink focus:border-ink focus:ring-1 focus:ring-ink"
        >
          <option value="">Select one</option>
          {options.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
        <Icon
          name="chevronDown"
          className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-fg-muted"
        />
      </div>
    </div>
  );
}

function FieldError({ msg, id }: { msg?: string; id?: string }) {
  return (
    <AnimatePresence initial={false}>
      {msg && (
        <motion.p
          id={id}
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="mt-1.5 text-[13px] font-medium text-red-700"
        >
          {msg}
        </motion.p>
      )}
    </AnimatePresence>
  );
}

function Success({ state }: { state: LeadState }) {
  return (
    <motion.div
      role="status"
      aria-live="polite"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: EASE }}
      className="py-6 text-center"
    >
      <div className="mx-auto grid size-14 place-items-center rounded-full bg-ink">
        <svg viewBox="0 0 24 24" className="size-7 text-signal" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <motion.path
            d="M20 6 9 17l-5-5"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          />
        </svg>
      </div>
      <h3 className="headline mt-6 text-2xl">
        Thanks, {state.firstName}! Request received.
      </h3>
      <p className="mx-auto mt-3 max-w-sm text-[15px] leading-relaxed text-fg-soft">
        A project lead will call you {site.responseTime} ({site.hoursShort}) to book your free on-site estimate.
      </p>
      <ol className="mx-auto mt-6 max-w-xs divide-y divide-line border-y border-line text-left text-sm text-fg-soft">
        {["We call to learn about the project", `Free on-site visit, usually ${site.estimateWindow}`, "Written, fixed-price quote"].map(
          (s, i) => (
            <motion.li
              key={s}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 + i * 0.12 }}
              className="flex items-center gap-4 py-3"
            >
              <StepNumber n={i + 1} />
              {s}
            </motion.li>
          ),
        )}
      </ol>
      <p className="mt-6 text-sm text-fg-muted">
        Need us sooner?{" "}
        <a href={site.phone.href} className="font-semibold text-ink underline decoration-signal decoration-2 underline-offset-4">
          Call {site.phone.display}
        </a>
      </p>
    </motion.div>
  );
}
