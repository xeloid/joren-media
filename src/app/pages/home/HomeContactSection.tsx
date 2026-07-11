import { SectionLabel } from "../../components/shared/SectionLabel";
import { ContactForm } from "../../components/shared/ContactForm";

export function HomeContactSection() {
  return (
      <section className="home-contact">
        <div className="home-contact__bg">
          <img
              src="/images/collections/SydneyWeekenderWoebegone/WoebegoneBoat-12.jpg"
              alt=""
              className="home-contact__bg-img"
          />
          <div className="home-contact__bg-overlay" />
        </div>
        <div className="home-contact__inner">
          <div className="home-contact__header">
            <SectionLabel>Get in Touch</SectionLabel>
            <h2 className="home-contact__heading">
              Let's Get In Touch —<br className="hidden sm:block" />
              I'd Be Thrilled to Help Bring Your Story to Life.
            </h2>
            <p className="home-contact__body">
              If my work resonates with you, I'd love to hear about your next project.
              I offer photography and videography both above and below the surface —
              from underwater adventures and meaningful moments to brand photography,
              merchandise, tourism campaigns, business social media content and
              visual storytelling that connects with your audience.
            </p>
          </div>
          <ContactForm/>
        </div>
      </section>
  );
}
