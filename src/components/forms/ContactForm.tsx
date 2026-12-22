"use client";

import Link from "next/link";
import { FormEvent, useRef, useState } from "react";
import { CheckCircle2, AlertCircle, Mail } from "lucide-react";
import {
  BUDGET_OPTIONS,
  SERVICE_INTEREST_OPTIONS,
  enquirySchema,
  extractFieldErrors,
} from "@/lib/enquiry-schema";
import type { ServiceInterest } from "@/types/content";
import { Button } from "@/components/ui/Button";

interface ContactFormProps {
  initialService: ServiceInterest;
  emailConfigured: boolean;
  fallbackEmail: string;
}

type SubmitState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "success" }
  | {
      status: "error";
      message: string;
      code?: "validation" | "unconfigured" | "rate_limited" | "server";
    };

interface FormValues {
  fullName: string;
  email: string;
  service: ServiceInterest;
  company: string;
  website: string;
  budget: string;
  timeline: string;
  message: string;
  privacyConsent: boolean;
  websiteConfirm: string;
}

const pillInputBase =
  "w-full min-h-[44px] rounded-full border bg-[#f1f1f2] px-4 py-2 text-[0.9rem] text-ink placeholder:text-muted/75 transition-all duration-[180ms] ease-[var(--ease-studio)] focus:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus disabled:cursor-not-allowed disabled:opacity-60";

const textareaBase =
  "w-full min-h-[112px] resize-y rounded-[1.25rem] border bg-[#f1f1f2] px-4 py-3 text-[0.9rem] text-ink placeholder:text-muted/75 transition-all duration-[180ms] ease-[var(--ease-studio)] focus:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus disabled:cursor-not-allowed disabled:opacity-60";

const labelClass = "sr-only";

export function ContactForm({
  initialService,
  emailConfigured,
  fallbackEmail,
}: ContactFormProps) {
  const [values, setValues] = useState<FormValues>({
    fullName: "",
    email: "",
    service: initialService,
    company: "",
    website: "",
    budget: "",
    timeline: "",
    message: "",
    privacyConsent: false,
    websiteConfirm: "",
  });

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [submitState, setSubmitState] = useState<SubmitState>({
    status: "idle",
  });
  const formRef = useRef<HTMLFormElement>(null);

  function updateField<K extends keyof FormValues>(
    key: K,
    value: FormValues[K],
  ) {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (fieldErrors[key]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  }

  function focusFirstInvalid(errors: Record<string, string>) {
    const order = [
      "fullName",
      "email",
      "service",
      "company",
      "website",
      "budget",
      "timeline",
      "message",
      "privacyConsent",
    ];
    const firstKey = order.find((key) => errors[key]);
    if (!firstKey || !formRef.current) return;
    const el = formRef.current.querySelector<HTMLElement>(
      `[name="${firstKey}"]`,
    );
    el?.focus();
  }

  function buildMailtoHref(): string {
    const serviceLabel =
      SERVICE_INTEREST_OPTIONS.find((item) => item.value === values.service)
        ?.label ?? "Project enquiry";
    const subject = encodeURIComponent(
      `${serviceLabel} enquiry — ${values.fullName || "Beyond One"}`,
    );
    const bodyLines = [
      values.fullName ? `Name: ${values.fullName}` : "",
      values.company ? `Company: ${values.company}` : "",
      values.website ? `Website: ${values.website}` : "",
      values.timeline ? `Timeline: ${values.timeline}` : "",
      `Service interest: ${serviceLabel}`,
      "",
      values.message || "Tell us about your project here.",
    ].filter((line, i, arr) => line !== "" || (i > 0 && arr[i - 1] !== ""));
    return `mailto:${fallbackEmail}?subject=${subject}&body=${encodeURIComponent(bodyLines.join("\n"))}`;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitState.status === "submitting") return;

    const parsed = enquirySchema.safeParse(values);
    if (!parsed.success) {
      const errors = extractFieldErrors(parsed.error);
      setFieldErrors(errors);
      setSubmitState({
        status: "error",
        code: "validation",
        message: "Please review the highlighted fields before sending.",
      });
      focusFirstInvalid(errors);
      return;
    }

    setFieldErrors({});
    setSubmitState({ status: "submitting" });

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const payload = (await response.json().catch(() => ({}))) as {
        error?: string;
        fieldErrors?: Record<string, string>;
        code?: string;
      };

      if (response.ok) {
        setSubmitState({ status: "success" });
        setValues({
          fullName: "",
          email: "",
          service: initialService,
          company: "",
          website: "",
          budget: "",
          timeline: "",
          message: "",
          privacyConsent: false,
          websiteConfirm: "",
        });
        return;
      }

      if (response.status === 400 && payload.fieldErrors) {
        setFieldErrors(payload.fieldErrors);
        setSubmitState({
          status: "error",
          code: "validation",
          message: payload.error || "Please review the highlighted fields.",
        });
        focusFirstInvalid(payload.fieldErrors);
        return;
      }

      if (response.status === 429) {
        setSubmitState({
          status: "error",
          code: "rate_limited",
          message:
            payload.error ||
            "Too many enquiries were submitted recently. Please try again later or email us directly.",
        });
        return;
      }

      if (response.status === 503) {
        setSubmitState({
          status: "error",
          code: "unconfigured",
          message:
            payload.error ||
            "Direct form delivery is not yet active on this environment. Please email us directly instead.",
        });
        return;
      }

      setSubmitState({
        status: "error",
        code: "server",
        message:
          payload.error ||
          "We could not send your enquiry right now. Please try again or email us directly.",
      });
    } catch {
      setSubmitState({
        status: "error",
        code: "server",
        message:
          "A network error prevented your enquiry from sending. Please try again or email us directly.",
      });
    }
  }

  if (submitState.status === "success") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-[1.75rem] border border-border bg-white p-8 shadow-subtle md:p-10"
      >
        <div className="flex items-start gap-4">
          <CheckCircle2
            aria-hidden="true"
            className="mt-0.5 h-6 w-6 shrink-0 text-success"
          />
          <div className="space-y-3">
            <h2 className="type-card text-ink">Your enquiry has been sent.</h2>
            <p className="type-body text-ink-secondary">
              Thank you for reaching out to Beyond One. You can also write to us
              directly at{" "}
              <a
                href={`mailto:${fallbackEmail}`}
                className="font-semibold text-ink underline decoration-control-border underline-offset-4 hover:text-[var(--paper-green)]"
              >
                {fallbackEmail}
              </a>
              .
            </p>
            <div className="pt-2">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setSubmitState({ status: "idle" })}
              >
                Send another enquiry
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const isSubmitting = submitState.status === "submitting";
  const borderFor = (field: string) =>
    fieldErrors[field]
      ? "border-error"
      : "border-ink/8 hover:border-ink/20 focus:border-ink/35";

  return (
    <div className="space-y-4">
      <form
        ref={formRef}
        onSubmit={handleSubmit}
        noValidate
        className="space-y-2.5"
      >
        {submitState.status === "error" ? (
          <div
            role="alert"
            aria-live="assertive"
            className="flex items-start gap-3 rounded-[1.25rem] border border-error/40 bg-error/5 p-4 text-[0.9375rem] text-error"
          >
            <AlertCircle
              aria-hidden="true"
              className="mt-0.5 h-5 w-5 shrink-0"
            />
            <div className="space-y-2">
              <p className="font-medium">{submitState.message}</p>
              {submitState.code === "unconfigured" ||
              submitState.code === "server" ? (
                <a
                  href={buildMailtoHref()}
                  className="inline-flex items-center gap-1.5 font-semibold underline underline-offset-4"
                >
                  Open draft in your email app
                </a>
              ) : null}
            </div>
          </div>
        ) : null}

        {/* Honeypot field */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="websiteConfirm">Leave this field empty</label>
          <input
            id="websiteConfirm"
            name="websiteConfirm"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={values.websiteConfirm}
            onChange={(e) => updateField("websiteConfirm", e.target.value)}
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="fullName" className={labelClass}>
            Name <span className="text-error" aria-hidden="true">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            placeholder="Name"
            autoComplete="name"
            disabled={isSubmitting}
            value={values.fullName}
            onChange={(e) => updateField("fullName", e.target.value)}
            aria-invalid={Boolean(fieldErrors.fullName)}
            aria-describedby={
              fieldErrors.fullName ? "fullName-error" : undefined
            }
            className={`${pillInputBase} ${borderFor("fullName")}`}
          />
          {fieldErrors.fullName ? (
            <p id="fullName-error" className="pl-2 text-[0.875rem] text-error">
              {fieldErrors.fullName}
            </p>
          ) : null}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="email" className={labelClass}>
            Email <span className="text-error" aria-hidden="true">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="Email"
            autoComplete="email"
            disabled={isSubmitting}
            value={values.email}
            onChange={(e) => updateField("email", e.target.value)}
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? "email-error" : undefined}
            className={`${pillInputBase} ${borderFor("email")}`}
          />
          {fieldErrors.email ? (
            <p id="email-error" className="pl-2 text-[0.875rem] text-error">
              {fieldErrors.email}
            </p>
          ) : null}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label htmlFor="company" className={labelClass}>
              Company name
            </label>
            <input
              id="company"
              name="company"
              type="text"
              placeholder="Company name"
              autoComplete="organization"
              disabled={isSubmitting}
              value={values.company}
              onChange={(e) => updateField("company", e.target.value)}
              aria-invalid={Boolean(fieldErrors.company)}
              aria-describedby={
                fieldErrors.company ? "company-error" : undefined
              }
              className={`${pillInputBase} ${borderFor("company")}`}
            />
            {fieldErrors.company ? (
              <p id="company-error" className="pl-2 text-[0.875rem] text-error">
                {fieldErrors.company}
              </p>
            ) : null}
          </div>

          <div className="space-y-1.5">
            <label htmlFor="website" className={labelClass}>
              Website
            </label>
            <input
              id="website"
              name="website"
              type="url"
              placeholder="Website (https://)"
              disabled={isSubmitting}
              value={values.website}
              onChange={(e) => updateField("website", e.target.value)}
              aria-invalid={Boolean(fieldErrors.website)}
              aria-describedby={
                fieldErrors.website ? "website-error" : undefined
              }
              className={`${pillInputBase} ${borderFor("website")}`}
            />
            {fieldErrors.website ? (
              <p id="website-error" className="pl-2 text-[0.875rem] text-error">
                {fieldErrors.website}
              </p>
            ) : null}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label htmlFor="service" className={labelClass}>
              Service interest{" "}
              <span className="text-error" aria-hidden="true">*</span>
            </label>
            <select
              id="service"
              name="service"
              required
              disabled={isSubmitting}
              value={values.service}
              onChange={(e) =>
                updateField("service", e.target.value as ServiceInterest)
              }
              aria-invalid={Boolean(fieldErrors.service)}
              aria-describedby={
                fieldErrors.service ? "service-error" : undefined
              }
              className={`${pillInputBase} ${borderFor("service")}`}
            >
              {SERVICE_INTEREST_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            {fieldErrors.service ? (
              <p id="service-error" className="pl-2 text-[0.875rem] text-error">
                {fieldErrors.service}
              </p>
            ) : null}
          </div>

          <div className="space-y-1.5">
            <label htmlFor="budget" className={labelClass}>
              Budget range
            </label>
            <select
              id="budget"
              name="budget"
              disabled={isSubmitting}
              value={values.budget}
              onChange={(e) => updateField("budget", e.target.value)}
              className={`${pillInputBase} border-transparent hover:border-border focus:border-control-border`}
            >
              {BUDGET_OPTIONS.map((option) => (
                <option key={option.value || "discuss"} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="timeline" className={labelClass}>
            Target timeline
          </label>
          <input
            id="timeline"
            name="timeline"
            type="text"
            placeholder="Target timeline (optional)"
            disabled={isSubmitting}
            value={values.timeline}
            onChange={(e) => updateField("timeline", e.target.value)}
            aria-invalid={Boolean(fieldErrors.timeline)}
            aria-describedby={
              fieldErrors.timeline ? "timeline-error" : undefined
            }
            className={`${pillInputBase} ${borderFor("timeline")}`}
          />
          {fieldErrors.timeline ? (
            <p id="timeline-error" className="pl-2 text-[0.875rem] text-error">
              {fieldErrors.timeline}
            </p>
          ) : null}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="message" className={labelClass}>
            What can we help you with?{" "}
            <span className="text-error" aria-hidden="true">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={5}
            disabled={isSubmitting}
            placeholder="What can we help you with?"
            value={values.message}
            onChange={(e) => updateField("message", e.target.value)}
            aria-invalid={Boolean(fieldErrors.message)}
            aria-describedby={
              fieldErrors.message ? "message-error" : undefined
            }
            className={`${textareaBase} ${borderFor("message")}`}
          />
          {fieldErrors.message ? (
            <p id="message-error" className="pl-2 text-[0.875rem] text-error">
              {fieldErrors.message}
            </p>
          ) : null}
        </div>

        <div className="space-y-1.5 pt-1">
          <label className="flex cursor-pointer items-start gap-3 pl-1 text-[0.875rem] leading-snug text-ink-secondary">
            <input
              type="checkbox"
              name="privacyConsent"
              checked={values.privacyConsent}
              disabled={isSubmitting}
              onChange={(e) => updateField("privacyConsent", e.target.checked)}
              aria-invalid={Boolean(fieldErrors.privacyConsent)}
              aria-describedby={
                fieldErrors.privacyConsent ? "privacyConsent-error" : undefined
              }
              className="mt-0.5 h-4 w-4 shrink-0 rounded accent-[var(--paper-green)]"
            />
            <span>
              I agree that Beyond One may use these details to respond to my
              enquiry, as described in the{" "}
              <Link
                href="/privacy"
                className="font-semibold text-ink underline decoration-control-border underline-offset-4 hover:text-[var(--paper-green)]"
              >
                Privacy Notice
              </Link>
              .
            </span>
          </label>
          {fieldErrors.privacyConsent ? (
            <p
              id="privacyConsent-error"
              className="pl-2 text-[0.875rem] text-error"
            >
              {fieldErrors.privacyConsent}
            </p>
          ) : null}
        </div>

        <div className="space-y-3 pt-2">
          {emailConfigured ? (
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex min-h-[46px] w-full items-center justify-center rounded-full bg-ink px-7 text-[0.9375rem] font-semibold text-white transition-all duration-[180ms] ease-[var(--ease-studio)] hover:-translate-y-px hover:bg-[var(--paper-green)] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? "Sending…" : "Send Message"}
            </button>
          ) : (
            <a
              href={buildMailtoHref()}
              className="inline-flex min-h-[46px] w-full items-center justify-center rounded-full bg-ink px-7 text-[0.9375rem] font-semibold text-white transition-all duration-[180ms] ease-[var(--ease-studio)] hover:-translate-y-px hover:bg-[var(--paper-green)]"
            >
              Draft Message in Email App
            </a>
          )}
          <p className="type-meta flex items-center justify-center gap-1.5 text-center text-muted">
            {!emailConfigured ? (
              <>
                <Mail aria-hidden="true" className="h-3.5 w-3.5" />
                <span>Opens your email app with your brief ready to send.</span>
              </>
            ) : (
              <span>
                Fields marked <span className="text-error">*</span> are required.
              </span>
            )}
          </p>
        </div>
      </form>
    </div>
  );
}
