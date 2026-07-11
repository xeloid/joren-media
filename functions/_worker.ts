/**
 * Cloudflare Pages Worker entry point.
 *
 * This file activates Worker mode so that:
 *  - Environment variables (RESEND_API_KEY etc.) can be set in the dashboard
 *  - The /api/contact endpoint is handled directly here
 *
 * All requests that don't match API routes are passed through
 * to the static asset handler.
 */

interface Env {
  RESEND_API_KEY: string;
  TO_EMAIL?: string;
  ASSETS: { fetch: typeof fetch };
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    
    // Handle /api/contact endpoint
    if (url.pathname === '/api/contact') {
      // Handle CORS preflight
      if (request.method === 'OPTIONS') {
        return new Response(null, {
          status: 204,
          headers: {
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Methods': 'POST, OPTIONS',
            'Access-Control-Allow-Headers': 'Content-Type',
            'Access-Control-Max-Age': '86400',
          },
        });
      }
      
      // Handle POST request
      if (request.method === 'POST') {
        return handleContactForm(request, env);
      }
      
      // Method not allowed for other methods
      return new Response('Method Not Allowed', { status: 405 });
    }
    
    // Everything else falls through to static assets
    return env.ASSETS.fetch(request);
  },
};

async function handleContactForm(request: Request, env: Env): Promise<Response> {
  try {
    // Parse request body
    const body = await request.json() as {
      name?: string;
      email?: string;
      subject?: string;
      message?: string;
    };

    const { name, email, subject, message } = body;

    // Validate required fields
    if (!name?.trim() || !email?.trim() || !message?.trim()) {
      return jsonResponse({ error: 'Name, email and message are required.' }, 422);
    }

    // Validate email format
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return jsonResponse({ error: 'Invalid email address.' }, 422);
    }

    // Check for API key
    if (!env.RESEND_API_KEY) {
      console.error('RESEND_API_KEY is not set');
      return jsonResponse({ error: 'Server configuration error.' }, 500);
    }

    // Send email via Resend
    const to = env.TO_EMAIL ?? 'johannarenwick.media@gmail.com';
    const emailBody = {
      from: 'contact@jorenmedia-website.bridget-m-renwick.workers.dev',
      to: [to], // This sends TO your Gmail address
      reply_to: email.trim(),
      subject: subject?.trim()
        ? `[JoRen Media] ${subject.trim()}`
        : `[JoRen Media] New enquiry from ${name.trim()}`,
      html: buildHtml(name, email, subject, message),
      text: buildText(name, email, subject, message),
    };

    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(emailBody),
    });

    if (!res.ok) {
      const detail = await res.text();
      console.error('Resend error:', res.status, detail);
      // Return more detailed error for debugging
      return jsonResponse({ 
        error: 'Failed to send email. Please try again.',
        debug: `Resend API returned ${res.status}: ${detail}`
      }, 502);
    }

    return jsonResponse({ ok: true });
  } catch (error) {
    console.error('Contact form error:', error);
    return jsonResponse({ error: 'Invalid request.' }, 400);
  }
}

function jsonResponse(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  });
}

function buildHtml(name: string, email: string, subject: string | undefined, message: string): string {
  const esc = (s?: string) =>
    (s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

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
            <td style="padding:8px 0">${esc(subject)}</td></tr>` : ''}
      </table>
      <h3 style="margin-top:24px">Message</h3>
      <p style="white-space:pre-wrap;background:#f5f5f5;padding:16px;border-radius:4px">${esc(message)}</p>
      <p style="color:#888;font-size:12px;margin-top:32px">
        Sent via the contact form at jorenmedia.com
      </p>
    </div>
  `;
}

function buildText(name: string, email: string, subject: string | undefined, message: string): string {
  return [
    'New enquiry — JoRen Media',
    '─────────────────────────',
    `Name:    ${name}`,
    `Email:   ${email}`,
    subject ? `Subject: ${subject}` : null,
    '',
    'Message:',
    message,
  ]
    .filter((l) => l !== null)
    .join('\n');
}
