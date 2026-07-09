import { useRef, useState } from "react";

type Status = "idle" | "sending" | "sent" | "error";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    website: "", // Honeypot trap
  });

  // Time trap: record when the form was first rendered.
  const mountedAt = useRef<number>(Date.now());

  const handle = async (e: React.FormEvent) => {
    e.preventDefault();

    // Honeypot check — silently succeed
    if (form.website) {
      setStatus("sent");
      return;
    }

    // Time trap — bot filled the form too fast
    const elapsed = Date.now() - mountedAt.current;
    if (elapsed < 4000) {
      setStatus("sent");
      return;
    }

    setStatus("sending");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          subject: form.subject,
          message: form.message,
          // Note: honeypot field is intentionally excluded from API request
        }),
      });

      if (res.ok) {
        setStatus("sent");
      } else {
        const data = await res.json().catch(() => ({}));
        setErrorMsg(
          (data as { error?: string }).error ??
            "Something went wrong. Please try again."
        );
        setStatus("error");
      }
    } catch {
      setErrorMsg("Network error. Please check your connection and try again.");
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <div className="contact-form__success">
        <p className="contact-form__success-title">Message received.</p>
        <p className="contact-form__success-body">
          I will be in touch within 24 hours.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handle} className="contact-form">
      <div className="contact-form__row">
        <div>
          <label className="form-label">Name</label>
          <input
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="form-input"
            placeholder="Your name"
          />
        </div>
        <div>
          <label className="form-label">Email</label>
          <input
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="form-input"
            placeholder="hello@you.com"
          />
        </div>
      </div>

      <div>
        <label className="form-label">Subject</label>
        <input
          type="text"
          value={form.subject}
          onChange={(e) => setForm({ ...form, subject: e.target.value })}
          className="form-input"
          placeholder="Commission / Print enquiry / Other"
        />
      </div>

      <div>
        <label className="form-label">Message</label>
        <textarea
          required
          rows={6}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className="form-input form-input--textarea"
          placeholder="Tell me about your project..."
        />
      </div>

      {/* Honeypot is visually hidden from humans, tempting for bots.
          We use CSS hiding (not type="hidden") so it appears in the DOM. */}
      <div className="form-honeypot" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          type="text"
          id="website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => setForm({ ...form, website: e.target.value })}
        />
      </div>

      {status === "error" && (
        <p className="text-sm text-red-400 -mb-1">{errorMsg}</p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="btn-primary w-full py-4 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {status === "sending" ? "Sending…" : "Send Message"}
      </button>
    </form>
  );
}
