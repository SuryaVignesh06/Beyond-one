import { z } from "zod";
import type { ServiceInterest } from "@/types/content";

export const SERVICE_INTEREST_OPTIONS: { value: ServiceInterest; label: string }[] = [
  { value: "branding", label: "Branding" },
  { value: "websites", label: "Websites" },
  { value: "digital-marketing", label: "Digital marketing" },
  { value: "combined", label: "Combined scope" },
  { value: "not-sure", label: "Not sure yet" },
];

export const BUDGET_OPTIONS = [
  { value: "", label: "Prefer to discuss" },
  { value: "under-5k", label: "Under $5,000" },
  { value: "5k-15k", label: "$5,000 – $15,000" },
  { value: "15k-30k", label: "$15,000 – $30,000" },
  { value: "30k-plus", label: "$30,000+" },
] as const;

const SERVICE_VALUES = ["branding", "websites", "digital-marketing", "combined", "not-sure"] as const;
const BUDGET_VALUES = ["", "under-5k", "5k-15k", "15k-30k", "30k-plus"] as const;

export function parseServiceInterest(raw: string | string[] | undefined): ServiceInterest {
  const value = Array.isArray(raw) ? raw[0] : raw;
  if (value && (SERVICE_VALUES as readonly string[]).includes(value)) {
    return value as ServiceInterest;
  }
  return "not-sure";
}

function isValidHttpUrl(value: string): boolean {
  if (!value) return true;
  try {
    const parsed = new URL(value);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

export const enquirySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(100, "Full name must be 100 characters or fewer."),
  email: z
    .string()
    .trim()
    .max(254, "Email address must be 254 characters or fewer.")
    .email("Please enter a valid email address."),
  service: z.enum(SERVICE_VALUES, {
    message: "Please select a service interest.",
  }),
  company: z
    .string()
    .trim()
    .max(120, "Company name must be 120 characters or fewer.")
    .optional()
    .default(""),
  website: z
    .string()
    .trim()
    .max(300, "Website URL must be 300 characters or fewer.")
    .refine(isValidHttpUrl, "Website URL must start with http:// or https://.")
    .optional()
    .default(""),
  budget: z.enum(BUDGET_VALUES).optional().default(""),
  timeline: z
    .string()
    .trim()
    .max(120, "Timeline must be 120 characters or fewer.")
    .optional()
    .default(""),
  message: z
    .string()
    .trim()
    .min(10, "Please share a short project description (at least 10 characters).")
    .max(2000, "Project description must be 2,000 characters or fewer."),
  privacyConsent: z.literal(true, {
    error: "Please confirm you agree to our privacy notice before sending.",
  }),
  /** Honeypot field — must remain empty for legitimate submissions */
  websiteConfirm: z.string().max(0).optional().default(""),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;

export function extractFieldErrors(error: z.ZodError): Record<string, string> {
  const fieldErrors: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = issue.path[0];
    if (typeof key === "string" && !fieldErrors[key]) {
      fieldErrors[key] = issue.message;
    }
  }
  return fieldErrors;
}
