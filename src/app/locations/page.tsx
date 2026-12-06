import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/page-hero";
import { Arrow } from "@/components/brand-elements";
import { photos } from "@/lib/cravory-content";

export const metadata: Metadata = {
  title: "Locations | Cravory",
  description:
    "Find Cravory location details, opening hours, and contact information.",
};

export default function LocationsPage() {
  return (
    <main className="interior-page">
      <PageHero
        eyebrow="COME FIND US"
        title={
          <>
            A table in your
            <br />
            <em>neighbourhood.</em>
          </>
        }
        description="Come as you are, bring whoever you love, and let us take care of the rest."
        image={photos.table}
        imageAlt="A warmly lit restaurant dining room ready to welcome guests"
      />

      <section className="location-details page-section">
        <div className="location-details__copy">
          <p className="eyebrow">VISIT CRAVORY</p>
          <h2>Location details</h2>
          <p>
            Our restaurant details have not been provided yet. We will add
            confirmed information here when it is available.
          </p>
          <dl className="location-facts">
            <div>
              <dt>Address</dt>
              <dd>To be provided</dd>
            </div>
            <div>
              <dt>Opening hours</dt>
              <dd>To be confirmed</dd>
            </div>
            <div>
              <dt>Phone and email</dt>
              <dd>
                <Link href="/contact">Contact details to be provided</Link>
              </dd>
            </div>
          </dl>
          <Link className="outline-link" href="/book-a-table">
            Book a table <Arrow />
          </Link>
        </div>

        <div
          className="map-placeholder"
          role="region"
          aria-label="Map area, location details to be provided"
        >
          <div className="map-placeholder__streets" aria-hidden="true" />
          <div className="map-placeholder__message">
            <span aria-hidden="true">✳</span>
            <p className="eyebrow">MAP TO COME</p>
            <p>A map will appear once the restaurant address is confirmed.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
