import type { Metadata } from "next";
import PageHero from "@/components/page-hero";
import { photos } from "@/lib/cravory-content";

export const metadata: Metadata = {
  title: "Contact | Cravory",
  description:
    "Contact Cravory. Restaurant contact details and form submission are not connected yet.",
};

export default function ContactPage() {
  return (
    <main className="interior-page">
      <PageHero
        eyebrow="SAY HELLO"
        title={
          <>
            We’d love to
            <br />
            <em>hear from you.</em>
          </>
        }
        description="Questions, notes, or a thought about your visit? Leave a message when our contact form is connected."
        image={photos.tea}
        imageAlt="A freshly poured cup on a cafe table"
      />

      <section className="contact-section page-section">
        <div className="contact-details">
          <p className="eyebrow">CONTACT DETAILS</p>
          <h2>We’re still getting the details in place.</h2>
          <p>
            No confirmed restaurant address, phone number, or email address is
            available in the project yet.
          </p>
          <dl className="location-facts">
            <div>
              <dt>Address</dt>
              <dd>To be provided</dd>
            </div>
            <div>
              <dt>Phone</dt>
              <dd>To be provided</dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>To be provided</dd>
            </div>
          </dl>
        </div>

        <div className="contact-form-panel">
          <h2>Send us a note</h2>
          <p className="form-notice">
            This form is a frontend-only preview. Messages are not sent.
          </p>
          <form className="contact-form">
            <label>
              <span>Your name</span>
              <input type="text" name="name" autoComplete="name" required />
            </label>
            <label>
              <span>Email address</span>
              <input
                type="email"
                name="email"
                autoComplete="email"
                required
              />
            </label>
            <label>
              <span>Your message</span>
              <textarea name="message" rows={5} required />
            </label>
            <button className="form-submit" type="button" disabled>
              Contact form coming soon
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
