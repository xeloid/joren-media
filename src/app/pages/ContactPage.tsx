import { Mail, MapPin } from "lucide-react";
import { InstagramIcon } from "../components/shared/InstagramIcon";
import { SectionLabel } from "../components/shared/SectionLabel";
import { ContactForm } from "../components/shared/ContactForm";

export function ContactPage() {
  return (
    <div className="page-container contact-page">
      <div className="contact-page__bg">
        <img 
          src="/images/collections/SydneyWeekenderWoebegone/WoebegoneBoat-12.jpg" 
          alt="" 
          className="contact-page__bg-img"
        />
        <div className="contact-page__bg-overlay" />
      </div>

      <div className="contact-page__grid">
        {/* Left — info */}
        <div>
          <SectionLabel>Contact</SectionLabel>
          <h1 className="contact-page__heading">Let's Talk</h1>
          <p className="contact-page__intro">
            Whether you have a specific project in mind or simply want to discuss
            what's possible, I'm happy to talk. All enquiries are responded to
            within 24 hours.
          </p>
        <p>
          <h2> Are you a small business in Jervis Bay? </h2>
        </p>
        <p className="contact-page__intro">
          <br/>
          Chat to me for a special discount offer on my services! :)
        </p>
          <div className="contact-page__details">
            <div className="contact-detail">
              <div className="contact-detail__icon">
                <Mail size={14} className="text-accent" />
              </div>
              <div>
                <p className="contact-detail__label">Email</p>
                <a href="mailto:johannarenwick.media@gmail.com" className="contact-detail__value">
                  johannarenwick.media@gmail.com
                </a>
              </div>
            </div>

            <div className="contact-detail">
              <div className="contact-detail__icon">
                <MapPin size={14} className="text-accent" />
              </div>
              <div>
                <p className="contact-detail__label">Based In</p>
                <p className="contact-detail__value">Jervis Bay, Australia</p>
                <p className="contact-detail__sub">Available worldwide</p>
              </div>
            </div>

            <div className="contact-detail">
              <div className="contact-detail__icon">
                <InstagramIcon size={14} className="text-accent" />
              </div>
              <div>
                <p className="contact-detail__label">Instagram</p>
                <a
                  href="https://www.instagram.com/jo.renn/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-detail__value"
                >
                  @jo.renn
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Right — form */}
        <div className="pt-2">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
