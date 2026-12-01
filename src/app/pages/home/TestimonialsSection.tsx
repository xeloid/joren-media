import { useState, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { SectionLabel } from "../../components/shared/SectionLabel";
import { TESTIMONIALS } from "../../data";

export function TestimonialsSection() {
  const [idx, setIdx] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  
  const prev = () => {
    setIdx((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
    setExpanded(false);
  };
  
  const next = () => {
    setIdx((i) => (i + 1) % TESTIMONIALS.length);
    setExpanded(false);
  };
  
  const t = TESTIMONIALS[idx];
  
  // Determine if the testimonial is long enough to need truncation
  const PREVIEW_LENGTH = 280;
  const isLong = t.quote.length > PREVIEW_LENGTH;
  
  // When collapsed, show a clean preview (cut at a word boundary)
  const previewText = isLong
    ? t.quote.slice(0, PREVIEW_LENGTH).replace(/\s+\S*$/, "") + "…"
    : t.quote;
  
  const displayQuote = expanded || !isLong ? t.quote : previewText;


  const toggleExpanded = () => {
    if (expanded) {
      // Scroll to top of testimonials section when collapsing
      sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setExpanded(!expanded);
  };

  return (
    <section className="testimonials" ref={sectionRef}>
      <div className="testimonials__inner">
        <SectionLabel>Testimonials</SectionLabel>

        <div className={`testimonials__quote-wrap ${isLong ? 'testimonials__quote-wrap--boxed' : ''}`}>
          <blockquote className="testimonials__quote" style={{ whiteSpace: 'pre-line' }}>
            &ldquo;{displayQuote}&rdquo;
          </blockquote>
          
          {isLong && (
            <button
              onClick={toggleExpanded}
              className="testimonials__read-more"
            >
              {expanded ? 'Show Less' : 'Read More'}
            </button>
          )}
          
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
                onClick={() => {
                  setIdx(i);
                  setExpanded(false);
                }}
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
