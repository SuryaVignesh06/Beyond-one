import { NextRequest, NextResponse } from "next/server";
import { enquirySchema, extractFieldErrors } from "@/lib/enquiry-schema";
import { getEmailConfigStatus, sendEnquiryEmail } from "@/lib/email";

const MAX_BODY_BYTES = 16_384;

function isAllowedOrigin(request: NextRequest): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true; // Same-origin or non-browser client

  const host = request.headers.get("host");
  if (!host) return false;

  try {
    const originUrl = new URL(origin);
    return originUrl.host === host;
  } catch {
    return false;
  }
}

export async function POST(request: NextRequest) {
  if (!isAllowedOrigin(request)) {
    return NextResponse.json(
      { error: "Request origin is not permitted." },
      { status: 403 },
    );
  }

  const contentLength = request.headers.get("content-length");
  if (contentLength && Number(contentLength) > MAX_BODY_BYTES) {
    return NextResponse.json(
      { error: "Enquiry payload is too large." },
      { status: 413 },
    );
  }

  let body: unknown;
  try {
    const raw = await request.text();
    if (raw.length > MAX_BODY_BYTES) {
      return NextResponse.json(
        { error: "Enquiry payload is too large." },
        { status: 413 },
      );
    }
    body = JSON.parse(raw);
  } catch {
    return NextResponse.json(
      { error: "Invalid request body." },
      { status: 400 },
    );
  }

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Please review the highlighted fields before sending.",
        fieldErrors: extractFieldErrors(parsed.error),
      },
      { status: 400 },
    );
  }

  // Silently reject honeypot submissions without triggering email delivery
  if (parsed.data.websiteConfirm) {
    return NextResponse.json(
      { error: "Unable to process submission." },
      { status: 400 },
    );
  }

  const emailConfig = getEmailConfigStatus();
  if (!emailConfig.configured) {
    return NextResponse.json(
      {
        code: "unconfigured",
        error:
          "Server email delivery is not configured yet. Please email us directly instead.",
      },
      { status: 503 },
    );
  }

  const result = await sendEnquiryEmail(parsed.data);
  if (!result.ok) {
    if (result.code === "unconfigured") {
      return NextResponse.json(
        {
          code: "unconfigured",
          error:
            "Server email delivery is not configured yet. Please email us directly instead.",
        },
        { status: 503 },
      );
    }

    return NextResponse.json(
      {
        error:
          "We could not deliver your enquiry right now. Please try again or email us directly.",
      },
      { status: 500 },
    );
  }

  return NextResponse.json(
    { message: "Your enquiry has been sent." },
    { status: 202 },
  );
}
