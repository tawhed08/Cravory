import type { Metadata } from "next";
import PageHero from "@/components/page-hero";
import { photos } from "@/lib/cravory-content";

export const metadata: Metadata = {
  title: "Book a Table | Cravory",
  description:
    "Plan a visit to Cravory. Online reservations are not connected yet.",
};

export default function BookingPage() {
  return (
    <main className="interior-page">
      <PageHero
        eyebrow="JOIN US"
        title={
          <>
            A seat saved
            <br />
            <em>just for you.</em>
          </>
        }
        description="Gather your favourite people and make an evening of it. Reservation details can be added here when online booking is ready."
        image={photos.table}
        imageAlt="A warmly lit table ready for guests"
      />

      <section className="booking-section page-section">
        <div className="booking-section__intro">
          <p className="eyebrow">PLAN YOUR VISIT</p>
          <h2>Tell us what you have in mind.</h2>
          <p>
            This form is a frontend-only preview. Online reservations are not
            connected, and submitting details is currently unavailable.
          </p>
          <p className="booking-section__detail">
            Once a booking service is chosen, this form can be connected to it.
          </p>
        </div>

        <form className="booking-form">
          <div className="booking-form__grid">
            <label>
              <span>Preferred date</span>
              <input type="date" name="date" required />
            </label>
            <label>
              <span>Preferred time</span>
              <input type="time" name="time" required />
            </label>
            <label>
              <span>Party size</span>
              <input
                type="number"
                name="partySize"
                min="1"
                placeholder="Number of guests"
                required
              />
            </label>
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
              <span>Phone number</span>
              <input
                type="tel"
                name="phone"
                autoComplete="tel"
                required
              />
            </label>
            <label className="booking-form__wide">
              <span>Anything else we should know? (optional)</span>
              <textarea name="notes" rows={3} />
            </label>
          </div>
          <button className="form-submit" type="button" disabled>
            Online booking coming soon
          </button>
        </form>
      </section>
    </main>
  );
}
