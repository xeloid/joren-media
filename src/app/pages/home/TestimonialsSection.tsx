import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { SectionLabel } from "../../components/shared/SectionLabel";
import { TESTIMONIALS } from "../../data";

export function TestimonialsSection() {
  const [idx, setIdx] = useState(0);
  const prev = () => setIdx((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  const next = () => setIdx((i) => (i + 1) % TESTIMONIALS.length);
  const t = TESTIMONIALS[idx];

  return (
    <section className="testimonials">
      <div className="testimonials__inner">
        <SectionLabel>Testimonials</SectionLabel>

        <div className="testimonials__quote-wrap">
          <blockquote className="testimonials__quote">
            &ldquo;{t.quote}&rdquo;
          </blockquote>
          <div className="testimonials__attribution">
            <span className="testimonials__name">{t.name}</span>
            {" — "}
            {t.role}
          </div>
        </div>

        <div className="testimonials__controls">
          <button onClick={prev} className="icon-btn" aria-label="Previous">
            <ChevronLeft size={15} />
          </button>
          <div className="testimonials__dots">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => setIdx(i)}
                className={`testimonials__dot ${i === idx ? "testimonials__dot--active" : ""}`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
          <button onClick={next} className="icon-btn" aria-label="Next">
            <ChevronRight size={15} />
          </button>
        </div>
      </div>
    </section>
  );
}
