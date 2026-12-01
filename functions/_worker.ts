/**
 * Cloudflare Worker entry point.
 *
 * Handles POST /api/contact (sends the contact form via Resend) and serves
 * everything else from the static assets in ./dist.
 *
 * Environment variables (set in the Cloudflare dashboard):
 *   RESEND_API_KEY_PROD  required
 *   TO_EMAIL             optional, defaults to johannarenwick.media@gmail.com
 */

interface Env {
  RESEND_API_KEY_PROD: string;
  TO_EMAIL?: string;
  ASSETS: { fetch: typeof fetch };
}

interface ContactForm {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
  website?: string; // honeypot: real visitors never fill this in
}

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

const DEFAULT_TO_EMAIL = "johannarenwick.media@gmail.com";

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === "/api/contact") {
      if (request.method === "OPTIONS") {
        return new Response(null, {
          status: 204,
          headers: { ...CORS_HEADERS, "Access-Control-Max-Age": "86400" },
        });
      }
      if (request.method === "POST") {
        return handleContactForm(request, env);
      }
      return new Response("Method Not Allowed", { status: 405 });
    }

    return env.ASSETS.fetch(request);
  },
};

async function handleContactForm(request: Request, env: Env): Promise<Response> {
  if (!(request.headers.get("content-type") ?? "").includes("application/json")) {
    return json({ error: "Expected JSON body." }, 400);
  }

  let body: ContactForm;
  try {
    body = await request.json();
  } catch {
    return json({ error: "Invalid JSON." }, 400);
  }

  // Pretend to succeed for bots so they don't retry.
  if (body.website) {
    return json({ ok: true });
  }

  const name = body.name?.trim() ?? "";
  const email = body.email?.trim() ?? "";
  const subject = body.subject?.trim() ?? "";
  const message = body.message?.trim() ?? "";

  if (!name || !email || !message) {
    return json({ error: "Name, email and message are required." }, 422);
  }
  if (!/^[^\s@"<>]+@[^\s@"<>]+\.[^\s@"<>]+$/.test(email)) {
    return json({ error: "Invalid email address." }, 422);
  }
  if (!env.RESEND_API_KEY_PROD) {
    console.error("RESEND_API_KEY_PROD is not set");
    return json({ error: "Server configuration error." }, 500);
  }

  const fields = { name, email, subject, message };
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${env.RESEND_API_KEY_PROD}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: "JoRen Media <onboarding@resend.dev>",
      to: [env.TO_EMAIL ?? DEFAULT_TO_EMAIL],
      reply_to: email,
      subject: subject ? `[JoRen Media] ${subject}` : `[JoRen Media] New enquiry from ${name}`,
      html: buildHtml(fields),
      text: buildText(fields),
    }),
  });

  if (!res.ok) {
    console.error("Resend error:", res.status, await res.text());
    return json({ error: "Failed to send email. Please try again." }, 502);
  }

  return json({ ok: true });
}

function json(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json", ...CORS_HEADERS },
  });
}

type Fields = { name: string; email: string; subject: string; message: string };

const esc = (s: string) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

function buildHtml({ name, email, subject, message }: Fields): string {
  return `
    <div style="font-family:sans-serif;max-width:600px;margin:0 auto;color:#1a1a1a">
      <h2 style="border-bottom:2px solid #0bbfa0;padding-bottom:8px;color:#0bbfa0">
        New enquiry - JoRen Media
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
        Sent via the contact form at jorenmedia.com.au
      </p>
    </div>
  `;
}

function buildText({ name, email, subject, message }: Fields): string {
  return [
    "New enquiry - JoRen Media",
    "",
    `Name:    ${name}`,
    `Email:   ${email}`,
    ...(subject ? [`Subject: ${subject}`] : []),
    "",
    "Message:",
    message,
  ].join("\n");
}
