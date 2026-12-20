import { site } from "@/config/site";
import { BUDGET_OPTIONS, SERVICE_INTEREST_OPTIONS, type EnquiryInput } from "@/lib/enquiry-schema";

export interface EmailConfigStatus {
  configured: boolean;
  provider: "resend" | "none";
}

export function getEmailConfigStatus(): EmailConfigStatus {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.ENQUIRY_FROM?.trim();
  if (apiKey && from) {
    return { configured: true, provider: "resend" };
  }
  return { configured: false, provider: "none" };
}

function escapePlain(value: string): string {
  return value.replace(/\r/g, "").trim();
}

export async function sendEnquiryEmail(
  data: EnquiryInput,
): Promise<{ ok: true } | { ok: false; code: "unconfigured" | "provider_error" }> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.ENQUIRY_FROM?.trim();
  const to = process.env.ENQUIRY_TO?.trim() || site.email;

  if (!apiKey || !from) {
    return { ok: false, code: "unconfigured" };
  }

  const serviceLabel =
    SERVICE_INTEREST_OPTIONS.find((item) => item.value === data.service)?.label ?? data.service;
  const budgetLabel =
    BUDGET_OPTIONS.find((item) => item.value === data.budget)?.label ?? "Prefer to discuss";

  const lines = [
    `New project enquiry for ${site.name}`,
    "----------------------------------------",
    `Name: ${escapePlain(data.fullName)}`,
    `Email: ${escapePlain(data.email)}`,
    `Service interest: ${serviceLabel}`,
    data.company ? `Company: ${escapePlain(data.company)}` : null,
    data.website ? `Website: ${escapePlain(data.website)}` : null,
    data.budget ? `Budget: ${budgetLabel}` : null,
    data.timeline ? `Timeline: ${escapePlain(data.timeline)}` : null,
    "",
    "Project description:",
    escapePlain(data.message),
  ].filter((line): line is string => line !== null);

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: data.email,
        subject: `Project enquiry: ${serviceLabel} — ${escapePlain(data.fullName)}`,
        text: lines.join("\n"),
      }),
    });

    if (!response.ok) {
      return { ok: false, code: "provider_error" };
    }

    return { ok: true };
  } catch {
    return { ok: false, code: "provider_error" };
  }
}
