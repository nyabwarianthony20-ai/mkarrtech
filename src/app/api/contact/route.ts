import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { contactFormSchema, serviceOptions } from "@/lib/contact-schema";
import { siteConfig } from "@/lib/site-config";

// In-memory rate limiter. Resets on redeploy/restart and is per-instance only —
// sufficient to blunt basic spam on a single-instance deployment. For multi-instance
// or serverless-at-scale hosting, replace with a shared store (e.g. Upstash Redis).
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const submissions = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (submissions.get(ip) ?? []).filter(
    (t) => now - t < RATE_LIMIT_WINDOW_MS
  );
  timestamps.push(now);
  submissions.set(ip, timestamps);
  return timestamps.length > RATE_LIMIT_MAX_REQUESTS;
}

function getServiceLabel(value: string) {
  return serviceOptions.find((s) => s.value === value)?.label ?? value;
}

export async function POST(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many requests. Please try again in a few minutes." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const parsed = contactFormSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Please check the form for errors.", issues: parsed.error.flatten().fieldErrors },
      { status: 400 }
    );
  }

  // Honeypot triggered — silently report success to avoid tipping off bots.
  if (parsed.data.company) {
    return NextResponse.json({ success: true });
  }

  const { name, email, phone, service, message } = parsed.data;
  const apiKey = process.env.RESEND_API_KEY;
  const toAddress = process.env.CONTACT_EMAIL_TO || siteConfig.contact.email;
  const fromAddress = process.env.CONTACT_EMAIL_FROM;

  if (!apiKey || !fromAddress) {
    console.error(
      "[contact] RESEND_API_KEY or CONTACT_EMAIL_FROM is not configured. See README for setup instructions."
    );
    return NextResponse.json(
      {
        error:
          "The contact form is not fully configured yet. Please reach out via WhatsApp, phone, or email in the meantime.",
      },
      { status: 503 }
    );
  }

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: fromAddress,
      to: toAddress,
      replyTo: email,
      subject: `New Website Inquiry — ${getServiceLabel(service)}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Phone:</strong> ${escapeHtml(phone || "Not provided")}</p>
        <p><strong>Service of Interest:</strong> ${escapeHtml(getServiceLabel(service))}</p>
        <p><strong>Message:</strong></p>
        <p>${escapeHtml(message).replace(/\n/g, "<br />")}</p>
      `,
    });

    if (error) {
      console.error("[contact] Resend error:", error);
      return NextResponse.json(
        { error: "We couldn't send your message right now. Please try again shortly." },
        { status: 502 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("[contact] Unexpected error:", err);
    return NextResponse.json(
      { error: "Something went wrong. Please try again shortly." },
      { status: 500 }
    );
  }
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
