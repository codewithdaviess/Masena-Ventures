import { NextResponse } from "next/server";
import { Resend } from "resend";

const MAX_BODY_LENGTH = 20_000;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type EnquiryPayload = {
  fullName?: unknown;
  email?: unknown;
  whatsapp?: unknown;
  phone?: unknown;
  product?: unknown;
  arrival?: unknown;
  duration?: unknown;
  travellers?: unknown;
  message?: unknown;
  website?: unknown;
};

function textValue(value: unknown, maximumLength: number) {
  return typeof value === "string" ? value.trim().slice(0, maximumLength) : "";
}

function escapeHtml(value: string) {
  return value.replace(
    /[&<>'"]/g,
    (character) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        "'": "&#39;",
        '"': "&quot;",
      })[character] ?? character,
  );
}

function errorResponse(message: string, status = 400) {
  return NextResponse.json({ success: false, message }, { status });
}

export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return errorResponse(
      "Enquiries are temporarily unavailable. Please email us directly.",
      503,
    );
  }

  let payload: EnquiryPayload;
  try {
    const body = await request.text();
    if (body.length > MAX_BODY_LENGTH) {
      return errorResponse("Your enquiry is too large.", 413);
    }
    payload = JSON.parse(body) as EnquiryPayload;
  } catch {
    return errorResponse("Please submit a valid enquiry.");
  }

  // Hidden honeypot field: real visitors never fill this in.
  if (textValue(payload.website, 100)) {
    return NextResponse.json({ success: true });
  }

  const fullName = textValue(payload.fullName, 120);
  const email = textValue(payload.email, 254);
  const whatsapp = textValue(payload.whatsapp, 40);
  const phone = textValue(payload.phone, 40);
  const product = textValue(payload.product, 160);
  const arrival = textValue(payload.arrival, 30);
  const durationValue = textValue(payload.duration, 40);
  const duration =
    ({
      "1-2": "1-2 days",
      "3-4": "3-4 days",
      "5-7": "5-7 days",
      "8-14": "8-14 days",
      "14+": "14+ days",
      unsure: "Not sure yet",
    } as Record<string, string>)[durationValue] ?? durationValue;
  const travellers = textValue(payload.travellers, 3);
  const message = textValue(payload.message, 4_000);

  if (!fullName || !email || !product || !arrival || !durationValue || !travellers) {
    return errorResponse("Please complete all required enquiry fields.");
  }
  if (!EMAIL_PATTERN.test(email)) {
    return errorResponse("Please enter a valid email address.");
  }

  const travellerCount = Number(travellers);
  if (!Number.isInteger(travellerCount) || travellerCount < 1 || travellerCount > 12) {
    return errorResponse("The number of travellers must be between 1 and 12.");
  }

  const from = process.env.RESEND_FROM_EMAIL ?? "Masena Grand Ventures <onboarding@resend.dev>";
  const to = process.env.ENQUIRY_TO_EMAIL ?? "daviesgotosa10@gmail.com";
  const subject = `New travel enquiry: ${product} — ${fullName}`;
  const details = [
    ["Name", fullName],
    ["Email", email],
    ["WhatsApp", whatsapp],
    ["Phone", phone || "Not provided"],
    ["Product of interest", product],
    ["Preferred travel date", arrival],
    ["Trip duration", duration],
    ["Travellers", travellers],
  ];
  const text = [
    "New travel enquiry for Masena Grand Ventures",
    "",
    ...details.map(([label, value]) => `${label}: ${value}`),
    "",
    `Additional requests: ${message || "None provided"}`,
  ].join("\n");
  const html = `
    <div style="font-family:Arial,sans-serif;color:#172033;line-height:1.5">
      <h1 style="font-size:22px">New travel enquiry</h1>
      <p>A new enquiry was submitted through the Masena Grand Ventures website.</p>
      <table cellpadding="8" cellspacing="0" style="border-collapse:collapse;width:100%;max-width:640px">
        ${details.map(([label, value]) => `<tr><td style="border-bottom:1px solid #e5e7eb;font-weight:bold;width:190px">${escapeHtml(label)}</td><td style="border-bottom:1px solid #e5e7eb">${escapeHtml(value)}</td></tr>`).join("")}
      </table>
      <h2 style="font-size:17px;margin-top:24px">Additional requests</h2>
      <p style="white-space:pre-wrap">${escapeHtml(message || "None provided")}</p>
    </div>
  `;

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to,
      replyTo: email,
      subject,
      text,
      html,
    });

    if (error) {
      console.error(
        `Resend enquiry error: ${error.name ?? "Unknown"} - ${error.message ?? "No message"} (status ${error.statusCode ?? "unknown"})`,
      );
      const message =
        error.statusCode === 403 && error.name === "validation_error"
          ? "Resend is still in testing mode. Verify a sending domain in Resend before sending enquiries to this address."
          : "We could not send your enquiry. Please try again.";
      return errorResponse(message, 502);
    }

    return NextResponse.json({
      success: true,
      message: "Thank you. Your enquiry has been sent. We will be in touch soon.",
    });
  } catch (error) {
    console.error("Unexpected enquiry error", error);
    return errorResponse("We could not send your enquiry. Please try again.", 500);
  }
}
