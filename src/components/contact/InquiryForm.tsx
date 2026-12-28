"use client";

import { useId, useState } from "react";
import { site } from "@/content/site";
import type { BriefProgress } from "./BriefDrawing";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Errors = Partial<Record<"name" | "email" | "message", string>>;

/**
 * Visually complete, accessible enquiry form. There is no backend yet, so a
 * valid submission says plainly that nothing was sent.
 */
export default function InquiryForm({
  scopes = site.services,
  legend = "What do you need?",
  messageLabel = "About the project",
  defaultScope,
  compact = false,
  optional = !compact,
  onProgress,
}: {
  scopes?: readonly string[];
  legend?: string;
  messageLabel?: string;
  defaultScope?: number;
  /** Ruled into cells, for the olive sheet. */
  compact?: boolean;
  /** Also ask for a phone number and the location. */
  optional?: boolean;
  /** Told what has been filled in so far, for the drawing beside the form. */
  onProgress?: (p: BriefProgress) => void;
} = {}) {
  const id = useId();
  const [errors, setErrors] = useState<Errors>({});
  const [done, setDone] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const next: Errors = {};
    if (!String(f.get("name") ?? "").trim()) next.name = "Enter your name.";
    const email = String(f.get("email") ?? "").trim();
    if (!email) next.email = "Enter your email address.";
    else if (!EMAIL.test(email)) next.email = "Enter an email address like name@example.com.";
    if (!String(f.get("message") ?? "").trim()) next.message = "Tell us a little about the project.";
    setErrors(next);
    if (Object.keys(next).length) {
      const first = e.currentTarget.querySelector<HTMLElement>(`[name="${Object.keys(next)[0]}"]`);
      first?.focus();
      return;
    }
    setDone(true);
  };

  const onInput = (e: React.FormEvent<HTMLFormElement>) => {
    if (!onProgress) return;
    const f = new FormData(e.currentTarget);
    const text = (k: string) => String(f.get(k) ?? "").trim();
    onProgress({ name: !!text("name"), email: EMAIL.test(text("email")), message: !!text("message"), started: true, scope: text("scope") });
  };

  const err = (k: keyof Errors) =>
    errors[k] ? (
      <p id={`${id}-${k}-err`} className="field-error">
        {errors[k]}
      </p>
    ) : null;

  return (
    <form noValidate onSubmit={onSubmit} onInput={onInput} className={compact ? "brief-form" : "grid gap-9"} aria-describedby={`${id}-note`}>
      <div className={compact ? "brief-row" : "grid gap-9 md:grid-cols-2 md:gap-x-8"}>
        <div className="field">
          <label htmlFor={`${id}-name`}>Name</label>
          <input id={`${id}-name`} name="name" autoComplete="name" aria-invalid={!!errors.name} aria-describedby={errors.name ? `${id}-name-err` : undefined} />
          {err("name")}
        </div>
        <div className="field">
          <label htmlFor={`${id}-email`}>Email</label>
          <input id={`${id}-email`} name="email" type="email" autoComplete="email" aria-invalid={!!errors.email} aria-describedby={errors.email ? `${id}-email-err` : undefined} />
          {err("email")}
        </div>
        {!optional ? null : (
          <>
            <div className="field">
              <label htmlFor={`${id}-phone`}>
                Phone <span>(optional)</span>
              </label>
              <input id={`${id}-phone`} name="phone" type="tel" autoComplete="tel" />
            </div>
            <div className="field">
              <label htmlFor={`${id}-loc`}>
                Project location <span>(optional)</span>
              </label>
              <input id={`${id}-loc`} name="location" />
            </div>
          </>
        )}
      </div>

      <fieldset className={compact ? "brief-scope" : "grid gap-3 border-0 p-0 m-0"}>
        <legend className="field-legend text-[14px] mb-3">{legend}</legend>
        <div className={compact ? "brief-choices" : "flex flex-wrap gap-2"}>
          {scopes.map((o, i) => (
            <label key={o} className="chip-choice">
              <input type="radio" name="scope" value={o} defaultChecked={i === (defaultScope ?? scopes.length - 1)} />
              <span>{o}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="field">
        <label htmlFor={`${id}-msg`}>{messageLabel}</label>
        <textarea id={`${id}-msg`} name="message" rows={compact ? 3 : 5} aria-invalid={!!errors.message} aria-describedby={errors.message ? `${id}-message-err` : undefined} />
        {err("message")}
      </div>

      <div className={compact ? "brief-send" : "flex flex-wrap items-center gap-x-8 gap-y-4"}>
        <button type="submit" className="btn-line form-submit">
          <span>Send enquiry</span>
        </button>
        <p id={`${id}-note`} className="t-note form-note max-w-[44ch]">
          Preview only: this form is not connected yet, so nothing will be sent.
        </p>
      </div>

      <p role="status" aria-live="polite" className={`t-small ${done ? (compact ? "brief-status" : "") : "sr-only"}`}>
        {done ? "Looks good. The form isn't connected yet, so this enquiry was not sent. Please reach the office on Instagram for now." : ""}
      </p>
    </form>
  );
}
