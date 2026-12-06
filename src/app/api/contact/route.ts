import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { contactFormSchema } from "@/lib/validation";
import { checkRateLimit } from "@/lib/rateLimit";

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip") || "unknown";
}

export async function POST(request: NextRequest) {
  const clientIp = getClientIp(request);
  const rateLimit = await checkRateLimit(clientIp);

  if (!rateLimit.allowed) {
    return NextResponse.json(
      {
        error: "Too many inquiries submitted. Please wait a few minutes and try again.",
      },
      {
        status: 429,
        headers: {
          "Retry-After": String(rateLimit.retryAfterSeconds),
        },
      }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }

  // Honeypot check: silently accept bot submissions without sending email
  if (
    typeof body === "object" &&
    body !== null &&
    "honeypot" in body &&
    typeof (body as { honeypot?: unknown }).honeypot === "string" &&
    (body as { honeypot: string }).honeypot.trim().length > 0
  ) {
    return NextResponse.json(
      {
        message:
          "Thank you for reaching out. We have received your inquiry and will respond shortly.",
      },
      { status: 200 }
    );
  }

  const parsed = contactFormSchema.safeParse(body);

  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0];
      if (typeof key === "string" && !fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }

    return NextResponse.json(
      {
        error: "Please check the form fields and fix any errors.",
        fieldErrors,
      },
      { status: 400 }
    );
  }

  const {
    fullName,
    businessEmail,
    companyName,
    website,
    serviceRequired,
    projectBudget,
    projectDetails,
  } = parsed.data;

  const resendApiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL;
  const fromEmail = process.env.CONTACT_FROM_EMAIL;

  if (!resendApiKey || !toEmail || !fromEmail) {
    return NextResponse.json(
      {
        error:
          "Email delivery is not configured yet. Please set RESEND_API_KEY, CONTACT_TO_EMAIL, and CONTACT_FROM_EMAIL on the server.",
      },
      { status: 503 }
    );
  }

  const resend = new Resend(resendApiKey);

  const safeName = escapeHtml(fullName);
  const safeEmail = escapeHtml(businessEmail);
  const safeCompany = escapeHtml(companyName || "Not provided");
  const safeWebsite = escapeHtml(website || "Not provided");
  const safeService = escapeHtml(serviceRequired);
  const safeBudget = escapeHtml(projectBudget || "Not specified");
  const safeDetails = escapeHtml(projectDetails).replace(/\n/g, "<br />");

  const safeSubjectService = serviceRequired.replace(/[\r\n]+/g, " ");
  const safeSubjectName = fullName.replace(/[\r\n]+/g, " ");

  try {
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: businessEmail,
      subject: `New Softiverse Inquiry: ${safeSubjectService} — ${safeSubjectName}`,
      text: [
        `New Project Inquiry — Softiverse`,
        `Full Name: ${fullName}`,
        `Business Email: ${businessEmail}`,
        `Company: ${companyName || "Not provided"}`,
        `Website: ${website || "Not provided"}`,
        `Service Required: ${serviceRequired}`,
        `Project Budget: ${projectBudget || "Not specified"}`,
        ``,
        `Project Details:`,
        projectDetails,
      ].join("\n"),
      html: `
        <div style="font-family: Arial, sans-serif; color: #0f172a; max-width: 600px; line-height: 1.6;">
          <h2 style="margin-bottom: 16px; color: #1e293b;">New Softiverse Project Inquiry</h2>
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
            <tr><td style="padding: 6px 0; font-weight: bold; width: 160px;">Full Name:</td><td>${safeName}</td></tr>
            <tr><td style="padding: 6px 0; font-weight: bold;">Business Email:</td><td>${safeEmail}</td></tr>
            <tr><td style="padding: 6px 0; font-weight: bold;">Company:</td><td>${safeCompany}</td></tr>
            <tr><td style="padding: 6px 0; font-weight: bold;">Website:</td><td>${safeWebsite}</td></tr>
            <tr><td style="padding: 6px 0; font-weight: bold;">Service Required:</td><td>${safeService}</td></tr>
            <tr><td style="padding: 6px 0; font-weight: bold;">Project Budget:</td><td>${safeBudget}</td></tr>
          </table>
          <div style="padding: 14px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 6px;">
            <p style="margin: 0 0 8px 0; font-weight: bold;">Project Details:</p>
            <p style="margin: 0;">${safeDetails}</p>
          </div>
        </div>
      `,
    });

    if (error) {
      return NextResponse.json(
        {
          error:
            "We could not deliver your inquiry right now. Please try again or email us directly.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json(
      {
        message:
          "Thank you for reaching out. Your project inquiry has been sent and we will respond shortly.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      {
        error:
          "An unexpected error occurred while sending your inquiry. Please try again later.",
      },
      { status: 502 }
    );
  }
}
