import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import worker from "./_worker";

const assets = { fetch: vi.fn(async () => new Response("static")) };
const env = { RESEND_API_KEY_PROD: "test-key", ASSETS: assets as unknown as { fetch: typeof fetch } };

const valid = { name: "Sam", email: "sam@example.com", subject: "Shoot", message: "Hello <b>there</b>" };

function post(body: unknown, contentType = "application/json") {
  return new Request("https://jorenmedia.com.au/api/contact", {
    method: "POST",
    headers: { "content-type": contentType },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });
}

let resend: ReturnType<typeof vi.fn>;

beforeEach(() => {
  resend = vi.fn(async () => new Response("{}", { status: 200 }));
  vi.stubGlobal("fetch", resend);
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.clearAllMocks();
});

describe("routing", () => {
  it("serves non-API paths from static assets", async () => {
    const res = await worker.fetch(new Request("https://jorenmedia.com.au/story"), env);
    expect(await res.text()).toBe("static");
    expect(assets.fetch).toHaveBeenCalledOnce();
  });

  it("answers CORS preflight", async () => {
    const res = await worker.fetch(
      new Request("https://jorenmedia.com.au/api/contact", { method: "OPTIONS" }),
      env
    );
    expect(res.status).toBe(204);
    expect(res.headers.get("Access-Control-Allow-Methods")).toContain("POST");
  });

  it("rejects other methods", async () => {
    const res = await worker.fetch(new Request("https://jorenmedia.com.au/api/contact"), env);
    expect(res.status).toBe(405);
  });
});

describe("POST /api/contact", () => {
  it("sends a valid enquiry via Resend", async () => {
    const res = await worker.fetch(post(valid), env);
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true });

    expect(resend).toHaveBeenCalledOnce();
    const [url, init] = resend.mock.calls[0];
    expect(url).toBe("https://api.resend.com/emails");
    const email = JSON.parse(init.body);
    expect(email.reply_to).toBe("sam@example.com");
    expect(email.subject).toBe("[JoRen Media] Shoot");
    expect(email.html).toContain("Hello &lt;b&gt;there&lt;/b&gt;");
    expect(email.html).not.toContain("<b>there</b>");
  });

  it("silently accepts honeypot submissions without sending", async () => {
    const res = await worker.fetch(post({ ...valid, website: "spam.example" }), env);
    expect(res.status).toBe(200);
    expect(resend).not.toHaveBeenCalled();
  });

  it.each([
    ["missing name", { ...valid, name: " " }],
    ["missing email", { ...valid, email: "" }],
    ["missing message", { ...valid, message: "" }],
  ])("rejects %s", async (_label, body) => {
    const res = await worker.fetch(post(body), env);
    expect(res.status).toBe(422);
    expect(resend).not.toHaveBeenCalled();
  });

  it.each(["not-an-email", 'a"b@example.com', "a@b"])("rejects invalid email %s", async (email) => {
    const res = await worker.fetch(post({ ...valid, email }), env);
    expect(res.status).toBe(422);
  });

  it("rejects non-JSON bodies", async () => {
    const res = await worker.fetch(post("name=Sam", "application/x-www-form-urlencoded"), env);
    expect(res.status).toBe(400);
  });

  it("rejects malformed JSON", async () => {
    const res = await worker.fetch(post("{not json"), env);
    expect(res.status).toBe(400);
  });

  it("returns 500 when the API key is missing", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    const res = await worker.fetch(post(valid), { ...env, RESEND_API_KEY_PROD: "" });
    expect(res.status).toBe(500);
  });

  it("returns 502 without leaking Resend's error", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    resend.mockResolvedValueOnce(new Response("secret upstream detail", { status: 403 }));
    const res = await worker.fetch(post(valid), env);
    expect(res.status).toBe(502);
    expect(await res.text()).not.toContain("secret upstream detail");
  });
});
