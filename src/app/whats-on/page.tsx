import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/page-hero";
import { Arrow, Ornament } from "@/components/brand-elements";
import { photos } from "@/lib/cravory-content";

export const metadata: Metadata = {
  title: "What’s On | Cravory",
  description:
    "See what is happening at Cravory. Event details will be shared here when confirmed.",
};

export default function WhatsOnPage() {
  return (
    <main className="interior-page">
      <PageHero
        eyebrow="GATHER AROUND"
        title={
          <>
            Good things are
            <br />
            <em>better together.</em>
          </>
        }
        description="This is where we will share gatherings, seasonal moments, and special experiences at Cravory."
        image={photos.closing}
        imageAlt="A warmly lit dining room ready to welcome guests"
      />

      <section className="whats-on-empty page-section">
        <Ornament />
        <p className="eyebrow">THE CRAVORY CALENDAR</p>
        <h2>Nothing on the calendar just yet.</h2>
        <p>
          There are no events listed at this time. We’ll add gatherings here
          once the details are confirmed.
        </p>
        <Link className="outline-link" href="/contact">
          Get in touch <Arrow />
        </Link>
      </section>
    </main>
  );
}
