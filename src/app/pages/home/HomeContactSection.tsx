import { SectionLabel } from "../../components/shared/SectionLabel";
import { ContactForm } from "../../components/shared/ContactForm";

export function HomeContactSection() {
  return (
    <section className="home-contact">
      <div className="home-contact__inner">
        <div className="home-contact__header">
          <SectionLabel>Get in Touch</SectionLabel>
          <h2 className="home-contact__heading">
            Let's Create Something
            <br />
            Remarkable
          </h2>
          <p className="home-contact__body">
            For commercial commissions, editorial assignments, print enquiries,
            or just to say hello.
          </p>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
