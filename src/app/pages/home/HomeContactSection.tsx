import { SectionLabel } from "../../components/shared/SectionLabel";
import { ContactForm } from "../../components/shared/ContactForm";

export function HomeContactSection() {
  return (
    <section className="home-contact">
      <div className="home-contact__inner">
        <div className="home-contact__header">
          <SectionLabel>Get in Touch</SectionLabel>
          <h2 className="home-contact__heading">
            Feel free to get in touch,
            <br />
            I’d be thrilled to help bring your story to life.
          </h2>
          <p className="home-contact__body">
            <p> If my work resonates with you, I'd love to hear about your next project.
              I offer photography and videography both above and below the surface. From underwater adventures and
              meaningful moments to brand photography, merchandise, tourism campaigns, business social media content
              and
              visual storytelling that connects with your audience.</p>
            <br/>

          </p>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
