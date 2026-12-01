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
    website: "", // honeypot
  });

  const mountedAt = useRef<number>(Date.now());

  const handle = async (e: React.FormEvent) => {
    e.preventDefault();

    // Bots fill the hidden field or submit instantly; show success without sending.
    if (form.website || Date.now() - mountedAt.current < 4000) {
      setStatus("sent");
      return;
    }

    setStatus("sending");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // The worker also checks the honeypot, for bots that post directly.
        body: JSON.stringify(form),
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
          <label htmlFor="contact-name" className="form-label">Name</label>
          <input
            id="contact-name"
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="form-input"
            placeholder="Your name"
          />
        </div>
        <div>
          <label htmlFor="contact-email" className="form-label">Email</label>
          <input
            id="contact-email"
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
        <label htmlFor="contact-subject" className="form-label">Subject</label>
        <input
          id="contact-subject"
          type="text"
          value={form.subject}
          onChange={(e) => setForm({ ...form, subject: e.target.value })}
          className="form-input"
          placeholder="Commission / Print enquiry / Other"
        />
      </div>

      <div>
        <label htmlFor="contact-message" className="form-label">Message</label>
        <textarea
          id="contact-message"
          required
          rows={6}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className="form-input form-input--textarea"
          placeholder="Tell me about your project..."
        />
      </div>

      {/* Honeypot: hidden with CSS so bots still see and fill it */}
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
