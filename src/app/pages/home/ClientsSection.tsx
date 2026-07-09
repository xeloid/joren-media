import { SectionLabel } from "../../components/shared/SectionLabel";
import { CLIENTS } from "../../data";

export function ClientsSection() {
  return (
    <section className="clients">
      <div className="clients__inner">
        <div className="clients__label">
          <SectionLabel>Clients &amp; Collaborations</SectionLabel>
        </div>
        <div className="clients__grid">
          {CLIENTS.map((c) => (
            <a
              key={c.name}
              href={c.url}
              target="_blank"
              rel="noopener noreferrer"
              className="clients__item group"
            >
              {c.logo && (
                <img
                  src={c.logo}
                  alt={c.name}
                  className="clients__logo"
                />
              )}
              <span className="clients__name">{c.name}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
