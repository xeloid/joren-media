/**
 * Cloudflare Pages Function — POST /api/contact
 *
 * Receives the contact form submission, validates it, and sends an email
 * via the Resend API (https://resend.com).
 *
 * Required environment variable (set in Cloudflare Pages dashboard):
 *   RESEND_API_KEY_PROD  — your Resend API key (starts with "re_")
 *
 * Optional environment variable:
 *   TO_EMAIL        — override the recipient address (defaults to johannarenwick.media@gmail.com)
 */

interface Env {
  RESEND_API_KEY_PROD: string;
  TO_EMAIL?: string;
}

interface FormBody {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
  website?: string; // honeypot
}

// Handle CORS preflight requests
export const onRequestOptions: PagesFunction = async () => {
  return new Response(null, {
    status: 204,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Access-Control-Max-Age": "86400",
    },
  });
};

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  // ── CORS / content-type guard ──────────────────────────────────────────────
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) {
    return json({ error: "Expected JSON body" }, 400);
  }

  let body: FormBody;
  try {
    body = await request.json<FormBody>();
  } catch {
    return json({ error: "Invalid JSON" }, 400);
  }

  const { name, email, subject, message } = body;

  // ── Basic validation ───────────────────────────────────────────────────────
  if (!name?.trim() || !email?.trim() || !message?.trim()) {
    return json({ error: "Name, email and message are required." }, 422);
  }

  if (!isValidEmail(email)) {
    return json({ error: "Invalid email address." }, 422);
  }

  // ── Send via Resend ────────────────────────────────────────────────────────
  const to = env.TO_EMAIL ?? "johannarenwick.media@gmail.com";
  const apiKey = env.RESEND_API_KEY_PROD;

  if (!apiKey) {
    console.error("RESEND_API_KEY is not set");
    return json({ error: "Server configuration error." }, 500);
  }

  const emailBody = {
    from: "JoRen Media Contact Form <onboarding@resend.dev>",
    to: [to],
    reply_to: email.trim(),
    subject: subject?.trim()
      ? `[JoRen Media] ${subject.trim()}`
      : `[JoRen Media] New enquiry from ${name.trim()}`,
    html: buildHtml({ name, email, subject, message }),
    text: buildText({ name, email, subject, message }),
  };

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(emailBody),
  });

  if (!res.ok) {
    const detail = await res.text();
    console.error("Resend error:", res.status, detail);
    return json({ error: "Failed to send email. Please try again." }, 502);
  }

  return json({ ok: true });
};

// ── Helpers ────────────────────────────────────────────────────────────────────

function json(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    },
  });
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

function buildHtml({ name, email, subject, message }: FormBody): string {
  const esc = (s?: string) =>
    (s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

  return `
    <div style="font-family:sans-serif;max-width:600px;margin:0 auto;color:#1a1a1a">
      <h2 style="border-bottom:2px solid #0bbfa0;padding-bottom:8px;color:#0bbfa0">
        New enquiry — JoRen Media
      </h2>
      <table style="width:100%;border-collapse:collapse">
        <tr><td style="padding:8px 0;font-weight:bold;width:100px">Name</td>
            <td style="padding:8px 0">${esc(name)}</td></tr>
        <tr><td style="padding:8px 0;font-weight:bold">Email</td>
            <td style="padding:8px 0"><a href="mailto:${esc(email)}">${esc(email)}</a></td></tr>
        ${subject ? `<tr><td style="padding:8px 0;font-weight:bold">Subject</td>
            <td style="padding:8px 0">${esc(subject)}</td></tr>` : ""}
      </table>
      <h3 style="margin-top:24px">Message</h3>
      <p style="white-space:pre-wrap;background:#f5f5f5;padding:16px;border-radius:4px">${esc(message)}</p>
      <p style="color:#888;font-size:12px;margin-top:32px">
        Sent via the contact form at jorenmedia.com
      </p>
    </div>
  `;
}

function buildText({ name, email, subject, message }: FormBody): string {
  return [
    "New enquiry — JoRen Media",
    "─────────────────────────",
    `Name:    ${name}`,
    `Email:   ${email}`,
    subject ? `Subject: ${subject}` : null,
    "",
    "Message:",
    message,
  ]
    .filter((l) => l !== null)
    .join("\n");
}
