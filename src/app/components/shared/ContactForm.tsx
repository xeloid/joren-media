import { useRef, useState } from "react";

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    website: "", // Honeypot trap
  });

  // Time trap: record when the form was first rendered.
  // TODO: When a backend is added, replace this with an HMAC-signed token
  //       issued by a /api/form-token endpoint so the timestamp can't be
  //       forged by a bot that runs the full JS bundle.
  const mountedAt = useRef<number>(Date.now());

  const handle = (e: React.FormEvent) => {
    e.preventDefault();

    // Honeypot check
    if (form.website) {
      setSent(true);
      return;
    }

    // Time trap
    const elapsed = Date.now() - mountedAt.current;
    if (elapsed < 4000) {
      setSent(true);
      return;
    }

    setSent(true);
  };

  if (sent) {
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

      <button type="submit" className="btn-primary w-full py-4">
        Send Message
      </button>
    </form>
  );
}
