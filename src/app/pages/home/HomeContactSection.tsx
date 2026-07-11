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
              Let's Get In Touch!
              <br/>
              I’d Be Thrilled to Help Bring Your Story to Life.
            </h2>
            <p className="home-contact__body">
              <br/>
              <p> If my work resonates with you, I'd love to hear about your next project.
                <br/>
                I offer photography and videography both above and below the surface.
                <br/>
                From underwater adventures and meaningful moments to brand photography,
                <br/>merchandise, tourism campaigns, business social media content and
                <br/>visual storytelling that connects with your audience.</p>
            </p>
          </div>
          <ContactForm/>
        </div>
      </section>
  );
}
