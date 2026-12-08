"use client";

import { useActionState, useCallback, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { submitContact, type ContactState } from "@/app/contact/actions";
import { AlertModal } from "@/components/ui/AlertModal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Inspector } from "@/components/ui/Inspector";
import { Reveal } from "@/components/ui/Reveal";
import { Wrap } from "@/components/layout/Wrap";
import { frames } from "@/lib/data";

const projectTypes = ["Design system", "Product design", "0 → 1 product", "Website", "Other"];
const budgets = ["< $10k", "$10k – 25k", "$25k – 50k", "$50k +"];
const timelines = ["As soon as possible", "Within 1 month", "1 – 3 months", "Just exploring"];

const initialState: ContactState = { status: "idle" };

const inputClass =
  "w-full border border-line-strong bg-bg/60 px-4 py-3 text-[15px] text-ink placeholder:text-ink-faint transition-[border-color,background] duration-[250ms] outline-none hover:border-ink-faint focus:border-accent focus:bg-bg aria-[invalid=true]:border-accent";

function Label({ htmlFor, children }: { htmlFor?: string; children: React.ReactNode }) {
  return (
    <label
      htmlFor={htmlFor}
      className="mb-2.5 block font-mono text-[11px] tracking-[0.08em] text-ink-faint uppercase"
    >
      {children}
    </label>
  );
}

function FieldError({ id, error }: { id: string; error?: string }) {
  if (!error) return null;
  return (
    <motion.p
      id={id}
      className="mt-2 text-[13px] text-accent"
      initial={{ opacity: 0, y: -4 }}
      animate={{ opacity: 1, y: 0 }}
    >
      {error}
    </motion.p>
  );
}

function ChipGroup({
  name,
  legend,
  options,
  defaultValue,
  error,
}: {
  name: string;
  legend: string;
  options: string[];
  defaultValue?: string;
  error?: string;
}) {
  return (
    <fieldset aria-describedby={error ? `${name}-error` : undefined}>
      <legend className="mb-2.5 block font-mono text-[11px] tracking-[0.08em] text-ink-faint uppercase">
        {legend}
      </legend>
      <div className="flex flex-wrap gap-2.5">
        {options.map((option) => (
          <label key={option} className="cursor-pointer">
            <input
              type="radio"
              name={name}
              value={option}
              defaultChecked={defaultValue === option}
              className="peer sr-only"
            />
            <span className="inline-block border border-line-strong px-3.5 py-2 text-[14px] text-ink-dim transition-[border-color,background,color] duration-[250ms] peer-checked:border-accent peer-checked:bg-accent-soft peer-checked:text-ink peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent hover:border-ink-faint hover:text-ink">
              {option}
            </span>
          </label>
        ))}
      </div>
      <FieldError id={`${name}-error`} error={error} />
    </fieldset>
  );
}

export function ContactForm() {
  const [state, formAction, pending] = useActionState(submitContact, initialState);
  // The alert is open for each new successful submission until dismissed.
  const [dismissedAt, setDismissedAt] = useState<number | undefined>();
  const alertOpen = state.status === "success" && state.submittedAt !== dismissedAt;
  const closeAlert = useCallback(
    () => setDismissedAt(state.submittedAt),
    [state.submittedAt],
  );
  const errors = state.errors ?? {};
  const values = state.values ?? {};

  return (
    <section className="section-frame section-frame--hero section-frame--last">
      <Wrap className="grid items-start gap-12 md:grid-cols-[0.85fr_1.15fr] md:gap-16">
        <div className="md:sticky md:top-32">
          <Eyebrow>Frame {frames.contact.num} / Start a project</Eyebrow>
          <Reveal>
            <h1 className="mb-6 font-display text-[clamp(38px,5.5vw,64px)] leading-[1.05] font-normal text-ink">
              Tell me about <em className="text-accent italic">what you&apos;re building.</em>
            </h1>
          </Reveal>
          <Reveal>
            <p className="mb-8 max-w-[420px] text-[17px] leading-[1.5] text-ink-dim">
              A few details help me come back with something useful, not a generic
              reply. I answer every enquiry within two working days.
            </p>
          </Reveal>
          <Reveal className="font-mono text-[12px] leading-[1.8] text-ink-faint uppercase">
            Prefer email?{" "}
            <a
              href="mailto:hello@iriscalder.design"
              className="border-b border-line-strong text-ink-dim transition-colors duration-[250ms] hover:border-accent hover:text-accent"
            >
              hello@iriscalder.design
            </a>
          </Reveal>
        </div>

        <Reveal>
          <Inspector label="Project_brief.form" className="bg-surface/40 p-6 md:p-10">
            <form
              key={state.submittedAt ?? "initial"}
              action={formAction}
              noValidate
              className="flex flex-col gap-7"
            >
              {/* Honeypot for bots — hidden from people and assistive tech. */}
              <div className="hidden" aria-hidden>
                <label>
                  Website
                  <input type="text" name="website" tabIndex={-1} autoComplete="off" />
                </label>
              </div>

              <div className="grid gap-7 md:grid-cols-2">
                <div>
                  <Label htmlFor="name">Your name *</Label>
                  <input
                    id="name"
                    name="name"
                    autoComplete="name"
                    placeholder="Jane Doe"
                    defaultValue={values.name}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? "name-error" : undefined}
                    className={inputClass}
                  />
                  <FieldError id="name-error" error={errors.name} />
                </div>
                <div>
                  <Label htmlFor="email">Email *</Label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="jane@company.com"
                    defaultValue={values.email}
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    className={inputClass}
                  />
                  <FieldError id="email-error" error={errors.email} />
                </div>
              </div>

              <div className="grid gap-7 md:grid-cols-2">
                <div>
                  <Label htmlFor="company">Company</Label>
                  <input
                    id="company"
                    name="company"
                    autoComplete="organization"
                    placeholder="Optional"
                    defaultValue={values.company}
                    className={inputClass}
                  />
                </div>
                <div>
                  <Label htmlFor="timeline">Timeline</Label>
                  <select
                    id="timeline"
                    name="timeline"
                    defaultValue={values.timeline ?? timelines[1]}
                    className={`${inputClass} cursor-pointer appearance-none bg-[url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' fill='none' stroke='%239a988f' stroke-width='1.5'%3E%3Cpath d='M2 4l4 4 4-4'/%3E%3C/svg%3E")] bg-[length:12px] bg-[position:right_16px_center] bg-no-repeat pr-10`}
                  >
                    {timelines.map((t) => (
                      <option key={t} value={t} className="bg-surface">
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <ChipGroup
                name="projectType"
                legend="Project type *"
                options={projectTypes}
                defaultValue={values.projectType}
                error={errors.projectType}
              />

              <ChipGroup
                name="budget"
                legend="Budget *"
                options={budgets}
                defaultValue={values.budget}
                error={errors.budget}
              />

              <div>
                <Label htmlFor="message">About the project *</Label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="What are you building, who is it for, and where are you stuck?"
                  defaultValue={values.message}
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? "message-error" : undefined}
                  className={`${inputClass} resize-y`}
                />
                <FieldError id="message-error" error={errors.message} />
              </div>

              {state.status === "error" && state.message && (
                <motion.p
                  role="alert"
                  className="border border-accent/40 bg-accent-soft px-4 py-3 text-[14px] text-ink"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  {state.message}
                </motion.p>
              )}

              <div className="flex flex-wrap items-center justify-between gap-5 border-t border-line pt-7">
                <Link
                  href="/"
                  className="font-mono text-[12px] tracking-[0.04em] text-ink-dim uppercase transition-colors duration-[250ms] hover:text-accent"
                >
                  ← Back home
                </Link>
                <button
                  type="submit"
                  disabled={pending}
                  className="group inline-flex min-w-[200px] cursor-pointer items-center justify-center gap-2 border border-accent bg-accent px-6 py-3.5 font-mono text-[12px] tracking-[0.08em] text-bg uppercase transition-[background,color,opacity] duration-[250ms] hover:bg-transparent hover:text-accent disabled:cursor-wait disabled:opacity-70"
                >
                  {pending ? (
                    <>
                      <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-t-transparent" />
                      Sending…
                    </>
                  ) : (
                    <>
                      Send enquiry
                      <span className="transition-transform duration-[250ms] group-hover:translate-x-1">
                        →
                      </span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </Inspector>
        </Reveal>
      </Wrap>

      <AlertModal
        open={alertOpen}
        variant="success"
        title="Message sent!"
        message="Thanks for reaching out. I'll read through your brief and reply within two working days."
        confirmLabel="Great, thanks"
        onClose={closeAlert}
      />
    </section>
  );
}
